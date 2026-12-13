/**
 * Lois de probabilité. Les fonctions de répartition et quantiles des lois continues
 * (normale, Student, χ², Fisher) s'appuient sur la bibliothèque scientifique jStat.
 *
 * Convention des quantiles (identique au cours) : q_p est la valeur telle que P(X ≤ q_p) = p
 * (probabilité cumulée À GAUCHE). Ex. : z_{0,975} = 1,96 ; χ²_{14 ; 0,025} = 5,629.
 */
import { jStat } from 'jstat'

// ---------------------------------------------------------------- outils combinatoires

export function combination(n: number, k: number): number {
  if (k < 0 || k > n) return 0
  k = Math.min(k, n - k)
  let c = 1
  for (let i = 1; i <= k; i++) c = (c * (n - k + i)) / i
  return Math.round(c)
}

export function factorial(n: number): number {
  let f = 1
  for (let i = 2; i <= n; i++) f *= i
  return f
}

// ---------------------------------------------------------------- lois discrètes (cours « Variables aléatoires »)

export const bernoulli = {
  pmf: (k: number, p: number) => (k === 1 ? p : k === 0 ? 1 - p : 0),
  mean: (p: number) => p,
  variance: (p: number) => p * (1 - p),
}

export const binomial = {
  pmf: (k: number, n: number, p: number) => combination(n, k) * p ** k * (1 - p) ** (n - k),
  cdf: (k: number, n: number, p: number) => {
    let s = 0
    for (let i = 0; i <= Math.floor(k); i++) s += binomial.pmf(i, n, p)
    return Math.min(1, s)
  },
  mean: (n: number, p: number) => n * p,
  variance: (n: number, p: number) => n * p * (1 - p),
}

export const poisson = {
  pmf: (k: number, lambda: number) => {
    // calcul en log pour la stabilité numérique
    let logF = 0
    for (let i = 2; i <= k; i++) logF += Math.log(i)
    return Math.exp(-lambda + k * Math.log(lambda) - logF)
  },
  cdf: (k: number, lambda: number) => {
    let s = 0
    for (let i = 0; i <= Math.floor(k); i++) s += poisson.pmf(i, lambda)
    return Math.min(1, s)
  },
  mean: (l: number) => l,
  variance: (l: number) => l,
}

/** Loi uniforme discrète sur {1, …, n} */
export const uniformDiscrete = {
  pmf: (k: number, n: number) => (Number.isInteger(k) && k >= 1 && k <= n ? 1 / n : 0),
  mean: (n: number) => (n + 1) / 2,
  variance: (n: number) => (n * n - 1) / 12,
}

/** Loi hypergéométrique H(n, p, N) — notation du cours */
export const hypergeometric = {
  pmf: (k: number, n: number, p: number, N: number) => {
    const N1 = Math.round(p * N)
    const N2 = N - N1
    return (combination(N1, k) * combination(N2, n - k)) / combination(N, n)
  },
  mean: (n: number, p: number) => n * p,
  variance: (n: number, p: number, N: number) => n * p * (1 - p) * ((N - n) / (N - 1)),
}

/** Loi géométrique (cours) : rang du premier succès, k ≥ 1 */
export const geometric = {
  pmf: (k: number, p: number) => (k >= 1 ? p * (1 - p) ** (k - 1) : 0),
  mean: (p: number) => 1 / p,
  variance: (p: number) => (1 - p) / (p * p),
}

// ---------------------------------------------------------------- lois continues

export const normal = {
  pdf: (x: number, mu = 0, sigma = 1) => Math.exp(-((x - mu) ** 2) / (2 * sigma * sigma)) / (sigma * Math.sqrt(2 * Math.PI)),
  cdf: (x: number, mu = 0, sigma = 1) => jStat.normal.cdf(x, mu, sigma),
  inv: (p: number, mu = 0, sigma = 1) => jStat.normal.inv(p, mu, sigma),
}

export const student = {
  pdf: (x: number, df: number) => jStat.studentt.pdf(x, df),
  cdf: (x: number, df: number) => jStat.studentt.cdf(x, df),
  inv: (p: number, df: number) => jStat.studentt.inv(p, df),
  mean: (df: number) => (df > 1 ? 0 : NaN),
  variance: (df: number) => (df > 2 ? df / (df - 2) : Infinity),
}

export const chiSquare = {
  pdf: (x: number, df: number) => (x < 0 ? 0 : jStat.chisquare.pdf(x, df)),
  cdf: (x: number, df: number) => (x <= 0 ? 0 : jStat.chisquare.cdf(x, df)),
  inv: (p: number, df: number) => jStat.chisquare.inv(p, df),
  mean: (df: number) => df,
  variance: (df: number) => 2 * df,
}

export const fisher = {
  pdf: (x: number, d1: number, d2: number) => (x < 0 ? 0 : jStat.centralF.pdf(x, d1, d2)),
  cdf: (x: number, d1: number, d2: number) => (x <= 0 ? 0 : jStat.centralF.cdf(x, d1, d2)),
  inv: (p: number, d1: number, d2: number) => jStat.centralF.inv(p, d1, d2),
}

export const uniformContinuous = {
  pdf: (x: number, a: number, b: number) => (x >= a && x <= b ? 1 / (b - a) : 0),
  mean: (a: number, b: number) => (a + b) / 2,
  variance: (a: number, b: number) => (b - a) ** 2 / 12,
}

export const exponential = {
  pdf: (x: number, alpha: number) => (x < 0 ? 0 : alpha * Math.exp(-alpha * x)),
  cdf: (x: number, alpha: number) => (x < 0 ? 0 : 1 - Math.exp(-alpha * x)),
  mean: (alpha: number) => 1 / alpha,
  variance: (alpha: number) => 1 / (alpha * alpha),
}

/** Raccourcis avec la notation du cours */
export const z = (p: number) => normal.inv(p)
export const t = (df: number, p: number) => student.inv(p, df)
export const chi2 = (df: number, p: number) => chiSquare.inv(p, df)
export const F = (d1: number, d2: number, p: number) => fisher.inv(p, d1, d2)
