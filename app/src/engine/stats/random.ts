/** Générateur pseudo-aléatoire reproductible (mulberry32) + échantillonneurs. */
export type Rng = () => number

export function createRng(seed: number): Rng {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export function hashString(s: string): number {
  let h = 2166136261
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}

export const randInt = (rng: Rng, min: number, max: number) => min + Math.floor(rng() * (max - min + 1))
export const pick = <T>(rng: Rng, xs: readonly T[]): T => xs[Math.floor(rng() * xs.length)]
export function shuffle<T>(rng: Rng, xs: readonly T[]): T[] {
  const a = [...xs]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}
export const round = (x: number, d: number) => Math.round(x * 10 ** d) / 10 ** d

/** Box-Muller */
export function randNormal(rng: Rng, mu = 0, sigma = 1): number {
  let u = 0
  while (u === 0) u = rng()
  const v = rng()
  return mu + sigma * Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v)
}

export type PopulationKind = 'uniform' | 'exponential' | 'bimodal' | 'skewed' | 'normal' | 'bernoulli'

export interface Population {
  kind: PopulationKind
  label: string
  mean: number
  sd: number
  sample: (rng: Rng) => number
  pdf: (x: number) => number
  domain: [number, number]
}

/** Populations utilisées par le simulateur du TCL (moyenne et écart-type exacts). */
export const populations: Record<PopulationKind, Population> = {
  uniform: {
    kind: 'uniform', label: 'Uniforme U([0 ; 10])', mean: 5, sd: 10 / Math.sqrt(12),
    sample: (r) => r() * 10, pdf: (x) => (x >= 0 && x <= 10 ? 0.1 : 0), domain: [0, 10],
  },
  exponential: {
    kind: 'exponential', label: 'Exponentielle E(0,5) — très asymétrique', mean: 2, sd: 2,
    sample: (r) => -Math.log(1 - r()) / 0.5, pdf: (x) => (x < 0 ? 0 : 0.5 * Math.exp(-0.5 * x)), domain: [0, 12],
  },
  bimodal: {
    kind: 'bimodal', label: 'Bimodale (mélange 50/50 de N(2 ; 1) et N(8 ; 1))', mean: 5, sd: Math.sqrt(1 + 9),
    sample: (r) => (r() < 0.5 ? randNormal(r, 2, 1) : randNormal(r, 8, 1)),
    pdf: (x) => 0.5 * (Math.exp(-((x - 2) ** 2) / 2) + Math.exp(-((x - 8) ** 2) / 2)) / Math.sqrt(2 * Math.PI), domain: [-1, 11],
  },
  skewed: {
    kind: 'skewed', label: 'Asymétrique : salaires (log-normale)', mean: Math.exp(1 + 0.6 ** 2 / 2), sd: Math.sqrt((Math.exp(0.36) - 1) * Math.exp(2 + 0.36)),
    sample: (r) => Math.exp(randNormal(r, 1, 0.6)),
    pdf: (x) => (x <= 0 ? 0 : Math.exp(-((Math.log(x) - 1) ** 2) / (2 * 0.36)) / (x * 0.6 * Math.sqrt(2 * Math.PI))), domain: [0, 12],
  },
  normal: {
    kind: 'normal', label: 'Normale N(5 ; 2²)', mean: 5, sd: 2,
    sample: (r) => randNormal(r, 5, 2), pdf: (x) => Math.exp(-((x - 5) ** 2) / 8) / (2 * Math.sqrt(2 * Math.PI)), domain: [-2, 12],
  },
  bernoulli: {
    kind: 'bernoulli', label: 'Bernoulli B(0,3) — oui/non', mean: 0.3, sd: Math.sqrt(0.21),
    sample: (r) => (r() < 0.3 ? 1 : 0), pdf: (x) => (x === 0 ? 0.7 : x === 1 ? 0.3 : 0), domain: [-0.5, 1.5],
  },
}
