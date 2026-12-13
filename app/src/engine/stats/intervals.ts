/**
 * Estimation par intervalle de confiance — formules du TD N°2 et du cours
 * « Estimation par intervalles de confiance » (Pr. A. Qaffou).
 *
 * Notation retenue dans l'application (celle du TD N°2) :
 *   S*² = (1/(n−1)) Σ (Xi − X̄)²  (variance corrigée, sans biais)
 *   s²n = (1/n) Σ (xi − x̄)²      (variance empirique biaisée)
 * ⚠ Le cours d'IC note S² la variance biaisée et Ŝ² la variance corrigée ;
 *   le cours d'estimation ponctuelle note S² la variance corrigée et S*² la biaisée.
 *   Les formules sont équivalentes (S/√(n−1) avec S biaisé = S* / √n avec S* corrigé).
 *
 * Chaque fonction renvoie un objet « Calculation » : formule, entrées, hypothèses,
 * résultats intermédiaires, résultat final et interprétation.
 */
import { chi2 as chi2q, F as Fq, t as tq, z as zq } from './distributions'

export interface CalcStep {
  label: string
  latex: string
  value?: number
}

export interface Calculation {
  title: string
  formula: string
  inputs: Record<string, number | string>
  assumptions: string[]
  steps: CalcStep[]
  lower: number
  upper: number
  estimate: number
  margin?: number
  critical: { name: string; value: number; source: 'calculé' | 'table' }
  interpretation: string
}

export const fmt = (x: number, d = 4) => {
  if (!Number.isFinite(x)) return String(x)
  const r = Number(x.toFixed(d))
  return r.toLocaleString('fr-FR', { maximumFractionDigits: d })
}

/** latex-friendly number (virgule décimale) */
export const L = (x: number, d = 4) => fmt(x, d).replace(/ |\s/g, '\\,').replace(',', '{,}')

const pct = (level: number) => `${fmt(level * 100, 2)}\\%`

function crit(name: string, computed: number, table?: number) {
  return table !== undefined
    ? { name, value: table, source: 'table' as const }
    : { name, value: computed, source: 'calculé' as const }
}

// ---------------------------------------------------------------- une population

export function ciMeanKnownSigma(p: { xbar: number; sigma: number; n: number; level: number; zTable?: number }): Calculation {
  const { xbar, sigma, n, level } = p
  const a = 1 - level
  const c = crit(`z_{${fmt(1 - a / 2, 4)}}`, zq(1 - a / 2), p.zTable)
  const se = sigma / Math.sqrt(n)
  const E = c.value * se
  return {
    title: 'IC de µ — σ connu',
    formula: 'IC_{1-\\alpha}(\\mu)=\\left[\\bar X_n - z_{1-\\alpha/2}\\dfrac{\\sigma}{\\sqrt n}\\;;\\;\\bar X_n + z_{1-\\alpha/2}\\dfrac{\\sigma}{\\sqrt n}\\right]',
    inputs: { 'x̄': xbar, 'σ': sigma, n, 'niveau 1−α': level },
    assumptions: ['Population normale N(µ, σ²) ou n ≥ 30', 'σ connu', 'Échantillon aléatoire simple (i.i.d.)'],
    steps: [
      { label: 'Valeur critique', latex: `${c.name} = ${L(c.value, 4)}`, value: c.value },
      { label: 'Erreur-type', latex: `\\dfrac{\\sigma}{\\sqrt n} = \\dfrac{${L(sigma)}}{\\sqrt{${n}}} = ${L(se)}`, value: se },
      { label: "Marge d'erreur", latex: `E = ${L(c.value, 4)} \\times ${L(se)} = ${L(E)}`, value: E },
      { label: 'Bornes', latex: `${L(xbar)} \\pm ${L(E)} = [${L(xbar - E)} \\,;\\, ${L(xbar + E)}]` },
    ],
    lower: xbar - E,
    upper: xbar + E,
    estimate: xbar,
    margin: E,
    critical: c,
    interpretation: `Par cette méthode, ${pct(level).replace('\\%', '%')} des intervalles construits sur des échantillons de taille ${n} contiennent la vraie moyenne µ. L'intervalle obtenu ici est [${fmt(xbar - E)} ; ${fmt(xbar + E)}].`,
  }
}

export function ciMeanUnknownSigma(p: { xbar: number; sStar: number; n: number; level: number; tTable?: number }): Calculation {
  const { xbar, sStar, n, level } = p
  const a = 1 - level
  const df = n - 1
  const c = crit(`t_{${df};\\,${fmt(1 - a / 2, 4)}}`, tq(df, 1 - a / 2), p.tTable)
  const se = sStar / Math.sqrt(n)
  const E = c.value * se
  return {
    title: 'IC de µ — σ inconnu (Student)',
    formula: 'IC_{1-\\alpha}(\\mu)=\\left[\\bar X_n - t_{n-1;\\,1-\\alpha/2}\\dfrac{S^*_n}{\\sqrt n}\\;;\\;\\bar X_n + t_{n-1;\\,1-\\alpha/2}\\dfrac{S^*_n}{\\sqrt n}\\right]',
    inputs: { 'x̄': xbar, 's*': sStar, n, 'niveau 1−α': level },
    assumptions: ['Population normale N(µ, σ²) (indispensable si n < 30)', 'σ inconnu, estimé par S*', `Degrés de liberté ν = n − 1 = ${df}`],
    steps: [
      { label: 'Degrés de liberté', latex: `\\nu = n-1 = ${df}`, value: df },
      { label: 'Valeur critique', latex: `${c.name} = ${L(c.value, 4)}`, value: c.value },
      { label: 'Erreur-type estimée', latex: `\\dfrac{s^*}{\\sqrt n} = \\dfrac{${L(sStar)}}{\\sqrt{${n}}} = ${L(se, 5)}`, value: se },
      { label: "Marge d'erreur", latex: `E = ${L(c.value, 4)} \\times ${L(se, 5)} = ${L(E)}`, value: E },
      { label: 'Bornes', latex: `${L(xbar)} \\pm ${L(E)} = [${L(xbar - E)} \\,;\\, ${L(xbar + E)}]` },
    ],
    lower: xbar - E,
    upper: xbar + E,
    estimate: xbar,
    margin: E,
    critical: c,
    interpretation: `σ étant inconnu, on remplace z par t à ${df} ddl, plus grand : l'intervalle est plus large pour compenser l'incertitude sur σ.`,
  }
}

export function ciProportion(p: { k?: number; phat?: number; n: number; level: number; zTable?: number }): Calculation & { conditionsOk: boolean } {
  const n = p.n
  const phat = p.phat ?? (p.k ?? 0) / n
  const a = 1 - p.level
  const c = crit(`z_{${fmt(1 - a / 2, 4)}}`, zq(1 - a / 2), p.zTable)
  const se = Math.sqrt((phat * (1 - phat)) / n)
  const E = c.value * se
  const conditionsOk = n >= 30 && n * phat >= 5 && n * (1 - phat) >= 5
  return {
    title: "IC d'une proportion p",
    formula: 'IC_{1-\\alpha}(p)=\\left[\\hat p_n - z_{1-\\alpha/2}\\sqrt{\\dfrac{\\hat p_n(1-\\hat p_n)}{n}}\\;;\\;\\hat p_n + z_{1-\\alpha/2}\\sqrt{\\dfrac{\\hat p_n(1-\\hat p_n)}{n}}\\right]',
    inputs: { 'p̂': phat, n, 'niveau 1−α': p.level },
    assumptions: ['n ≥ 30', 'n·p̂ ≥ 5 et n(1 − p̂) ≥ 5 (approximation normale)', 'p et q remplacés par leurs estimations (méthode des estimateurs)'],
    steps: [
      { label: 'Estimation ponctuelle', latex: `\\hat p = ${L(phat)}`, value: phat },
      { label: 'Conditions', latex: `n\\hat p = ${L(n * phat, 2)},\\; n(1-\\hat p) = ${L(n * (1 - phat), 2)}` },
      { label: 'Valeur critique', latex: `${c.name} = ${L(c.value, 4)}`, value: c.value },
      { label: 'Erreur-type', latex: `\\sqrt{\\dfrac{${L(phat)}\\times ${L(1 - phat)}}{${n}}} = ${L(se, 5)}`, value: se },
      { label: "Marge d'erreur", latex: `E = ${L(c.value, 4)}\\times ${L(se, 5)} = ${L(E)}`, value: E },
      { label: 'Bornes', latex: `[${L(phat - E)} \\,;\\, ${L(phat + E)}]` },
    ],
    lower: phat - E,
    upper: phat + E,
    estimate: phat,
    margin: E,
    critical: c,
    conditionsOk,
    interpretation: conditionsOk
      ? `Au niveau ${fmt(p.level * 100, 1)} %, la proportion de la population est estimée entre ${fmt((phat - E) * 100, 2)} % et ${fmt((phat + E) * 100, 2)} %.`
      : "⚠ Conditions d'approximation normale non satisfaites : cet intervalle n'est pas fiable.",
    }
}

export function ciVariance(p: { sStar2: number; n: number; level: number; chiLow?: number; chiHigh?: number }): Calculation {
  const { sStar2, n, level } = p
  const a = 1 - level
  const df = n - 1
  const lo = crit(`\\chi^2_{${df};\\,${fmt(a / 2, 4)}}`, chi2q(df, a / 2), p.chiLow)
  const hi = crit(`\\chi^2_{${df};\\,${fmt(1 - a / 2, 4)}}`, chi2q(df, 1 - a / 2), p.chiHigh)
  const num = df * sStar2
  return {
    title: 'IC de la variance σ²',
    formula: 'IC_{1-\\alpha}(\\sigma^2)=\\left[\\dfrac{(n-1)S^{*2}_n}{\\chi^2_{n-1;\\,1-\\alpha/2}}\\;;\\;\\dfrac{(n-1)S^{*2}_n}{\\chi^2_{n-1;\\,\\alpha/2}}\\right]',
    inputs: { 's*²': sStar2, n, 'niveau 1−α': level },
    assumptions: ['Population normale N(µ, σ²) — indispensable', `(n−1)S*²/σ² ∼ χ²(${df})`, "Intervalle NON symétrique autour de s*²"],
    steps: [
      { label: 'Numérateur', latex: `(n-1)s^{*2} = ${df}\\times ${L(sStar2)} = ${L(num)}`, value: num },
      { label: 'Quantiles', latex: `${lo.name} = ${L(lo.value, 3)},\\quad ${hi.name} = ${L(hi.value, 3)}` },
      { label: 'Bornes', latex: `\\left[\\dfrac{${L(num)}}{${L(hi.value, 3)}}\\,;\\,\\dfrac{${L(num)}}{${L(lo.value, 3)}}\\right] = [${L(num / hi.value, 3)}\\,;\\,${L(num / lo.value, 3)}]` },
    ],
    lower: num / hi.value,
    upper: num / lo.value,
    estimate: sStar2,
    critical: hi,
    interpretation: "Attention à l'inversion : le GRAND quantile χ²(1−α/2) donne la borne INFÉRIEURE. Pour l'IC de σ, on prend la racine carrée des bornes.",
  }
}

// ---------------------------------------------------------------- deux populations

export function ciDiffMeansKnown(p: { x1: number; x2: number; s1: number; s2: number; n1: number; n2: number; level: number; zTable?: number }): Calculation {
  const a = 1 - p.level
  const c = crit(`z_{${fmt(1 - a / 2, 4)}}`, zq(1 - a / 2), p.zTable)
  const d = p.x1 - p.x2
  const se = Math.sqrt((p.s1 * p.s1) / p.n1 + (p.s2 * p.s2) / p.n2)
  const E = c.value * se
  return {
    title: 'IC de µ1 − µ2 — variances connues',
    formula: 'IC_{1-\\alpha}(\\mu_1-\\mu_2)=(\\bar X_1-\\bar X_2)\\pm z_{1-\\alpha/2}\\sqrt{\\dfrac{\\sigma_1^2}{n_1}+\\dfrac{\\sigma_2^2}{n_2}}',
    inputs: { 'x̄1': p.x1, 'x̄2': p.x2, 'σ1': p.s1, 'σ2': p.s2, n1: p.n1, n2: p.n2, 'niveau 1−α': p.level },
    assumptions: ['Deux populations normales (ou n1, n2 ≥ 30)', 'σ1 et σ2 connus', 'Échantillons indépendants'],
    steps: [
      { label: 'Différence observée', latex: `\\bar x_1-\\bar x_2 = ${L(d)}`, value: d },
      { label: 'Erreur-type', latex: `\\sqrt{\\dfrac{${L(p.s1)}^2}{${p.n1}}+\\dfrac{${L(p.s2)}^2}{${p.n2}}} = ${L(se)}`, value: se },
      { label: "Marge d'erreur", latex: `E = ${L(c.value, 4)}\\times ${L(se)} = ${L(E)}`, value: E },
      { label: 'Bornes', latex: `[${L(d - E)}\\,;\\,${L(d + E)}]` },
    ],
    lower: d - E,
    upper: d + E,
    estimate: d,
    margin: E,
    critical: c,
    interpretation: d - E > 0 || d + E < 0 ? "0 n'appartient pas à l'intervalle : la différence des moyennes est significative à ce niveau." : "0 appartient à l'intervalle : on ne peut pas conclure à une différence significative.",
  }
}

export function ciDiffMeansPooled(p: { x1: number; x2: number; s1Star2: number; s2Star2: number; n1: number; n2: number; level: number; tTable?: number }): Calculation {
  const a = 1 - p.level
  const nu = p.n1 + p.n2 - 2
  const c = crit(`t_{${nu};\\,${fmt(1 - a / 2, 4)}}`, tq(nu, 1 - a / 2), p.tTable)
  const sp2 = ((p.n1 - 1) * p.s1Star2 + (p.n2 - 1) * p.s2Star2) / nu
  const sp = Math.sqrt(sp2)
  const k = Math.sqrt(1 / p.n1 + 1 / p.n2)
  const d = p.x1 - p.x2
  const E = c.value * sp * k
  return {
    title: 'IC de µ1 − µ2 — variances inconnues égales',
    formula: 'IC_{1-\\alpha}(\\mu_1-\\mu_2)=(\\bar X_1-\\bar X_2)\\pm t_{\\nu;\\,1-\\alpha/2}\\,S_p\\sqrt{\\dfrac1{n_1}+\\dfrac1{n_2}},\\quad S_p^2=\\dfrac{(n_1-1)S_1^{*2}+(n_2-1)S_2^{*2}}{n_1+n_2-2}',
    inputs: { 'x̄1': p.x1, 'x̄2': p.x2, 's1*²': p.s1Star2, 's2*²': p.s2Star2, n1: p.n1, n2: p.n2, 'niveau 1−α': p.level },
    assumptions: ['Deux populations normales', 'Variances inconnues mais supposées égales (σ1² = σ2²)', 'Échantillons indépendants', `ν = n1 + n2 − 2 = ${nu}`],
    steps: [
      { label: 'Variance groupée', latex: `S_p^2 = \\dfrac{${p.n1 - 1}\\times ${L(p.s1Star2)} + ${p.n2 - 1}\\times ${L(p.s2Star2)}}{${nu}} = ${L(sp2)}`, value: sp2 },
      { label: 'Écart-type groupé', latex: `S_p = ${L(sp)}`, value: sp },
      { label: 'Facteur', latex: `\\sqrt{\\tfrac1{${p.n1}}+\\tfrac1{${p.n2}}} = ${L(k)}`, value: k },
      { label: "Marge d'erreur", latex: `E = ${L(c.value, 4)}\\times ${L(sp)}\\times ${L(k)} = ${L(E)}`, value: E },
      { label: 'Bornes', latex: `${L(d)}\\pm ${L(E)} = [${L(d - E)}\\,;\\,${L(d + E)}]` },
    ],
    lower: d - E,
    upper: d + E,
    estimate: d,
    margin: E,
    critical: c,
    interpretation: d - E > 0 || d + E < 0 ? "0 n'appartient pas à l'intervalle : différence significative." : "0 appartient à l'intervalle : différence non significative.",
  }
}

export function ciDiffProportions(p: { p1: number; p2: number; n1: number; n2: number; level: number; zTable?: number }): Calculation {
  const a = 1 - p.level
  const c = crit(`z_{${fmt(1 - a / 2, 4)}}`, zq(1 - a / 2), p.zTable)
  const d = p.p1 - p.p2
  const se = Math.sqrt((p.p1 * (1 - p.p1)) / p.n1 + (p.p2 * (1 - p.p2)) / p.n2)
  const E = c.value * se
  return {
    title: 'IC de p1 − p2',
    formula: 'IC_{1-\\alpha}(p_1-p_2)=(\\hat p_1-\\hat p_2)\\pm z_{1-\\alpha/2}\\sqrt{\\dfrac{\\hat p_1(1-\\hat p_1)}{n_1}+\\dfrac{\\hat p_2(1-\\hat p_2)}{n_2}}',
    inputs: { 'p̂1': p.p1, 'p̂2': p.p2, n1: p.n1, n2: p.n2, 'niveau 1−α': p.level },
    assumptions: ['Grands échantillons (n1, n2 ≥ 30)', 'ni·p̂i ≥ 5 et ni(1 − p̂i) ≥ 5', 'Échantillons indépendants'],
    steps: [
      { label: 'Différence observée', latex: `\\hat p_1-\\hat p_2 = ${L(d)}`, value: d },
      { label: 'Erreur-type', latex: `\\sqrt{\\dfrac{${L(p.p1)}\\times${L(1 - p.p1)}}{${p.n1}}+\\dfrac{${L(p.p2)}\\times${L(1 - p.p2)}}{${p.n2}}} = ${L(se, 5)}`, value: se },
      { label: "Marge d'erreur", latex: `E = ${L(c.value, 4)}\\times ${L(se, 5)} = ${L(E)}`, value: E },
      { label: 'Bornes', latex: `[${L(d - E)}\\,;\\,${L(d + E)}]` },
    ],
    lower: d - E,
    upper: d + E,
    estimate: d,
    margin: E,
    critical: c,
    interpretation: d - E > 0 || d + E < 0 ? "0 n'appartient pas à l'intervalle : les proportions diffèrent significativement." : "0 appartient à l'intervalle : pas de différence significative.",
  }
}

export function ciVarianceRatio(p: { s1Star2: number; s2Star2: number; n1: number; n2: number; level: number; F12?: number; F21?: number }): Calculation {
  const a = 1 - p.level
  const d1 = p.n1 - 1
  const d2 = p.n2 - 1
  const fA = crit(`F_{${d1},${d2};\\,${fmt(1 - a / 2, 4)}}`, Fq(d1, d2, 1 - a / 2), p.F12)
  const fB = crit(`F_{${d2},${d1};\\,${fmt(1 - a / 2, 4)}}`, Fq(d2, d1, 1 - a / 2), p.F21)
  const r = p.s1Star2 / p.s2Star2
  return {
    title: 'IC du rapport σ1²/σ2²',
    formula: 'IC_{1-\\alpha}\\!\\left(\\dfrac{\\sigma_1^2}{\\sigma_2^2}\\right)=\\left[\\dfrac{S_1^{*2}}{S_2^{*2}}\\cdot\\dfrac{1}{F_{n_1-1,n_2-1;\\,1-\\alpha/2}}\\;;\\;\\dfrac{S_1^{*2}}{S_2^{*2}}\\cdot F_{n_2-1,n_1-1;\\,1-\\alpha/2}\\right]',
    inputs: { 's1*²': p.s1Star2, 's2*²': p.s2Star2, n1: p.n1, n2: p.n2, 'niveau 1−α': p.level },
    assumptions: ['Deux populations normales indépendantes', 'Rappel : F_{α}(n1,n2) = 1 / F_{1−α}(n2,n1)'],
    steps: [
      { label: 'Rapport observé', latex: `\\dfrac{s_1^{*2}}{s_2^{*2}} = \\dfrac{${L(p.s1Star2)}}{${L(p.s2Star2)}} = ${L(r)}`, value: r },
      { label: 'Quantiles de Fisher', latex: `${fA.name} = ${L(fA.value, 3)},\\quad ${fB.name} = ${L(fB.value, 3)}` },
      { label: 'Bornes', latex: `\\left[\\dfrac{${L(r)}}{${L(fA.value, 3)}}\\,;\\,${L(r)}\\times ${L(fB.value, 3)}\\right] = [${L(r / fA.value, 3)}\\,;\\,${L(r * fB.value, 3)}]` },
    ],
    lower: r / fA.value,
    upper: r * fB.value,
    estimate: r,
    critical: fA,
    interpretation: r / fA.value <= 1 && 1 <= r * fB.value ? "1 appartient à l'intervalle : l'égalité des variances est plausible." : "1 n'appartient pas à l'intervalle : les variances diffèrent significativement.",
  }
}

/** Taille minimale : n* ≥ z²_{1−α/2} σ² / C² (précision absolue C) */
export function sampleSizeMean(p: { sigma: number; C: number; level: number; zTable?: number }) {
  const zc = p.zTable ?? zq(1 - (1 - p.level) / 2)
  const raw = (zc * zc * p.sigma * p.sigma) / (p.C * p.C)
  return { raw, n: Math.ceil(raw - 1e-9), z: zc }
}
