declare module 'jstat' {
  interface ContinuousDist {
    pdf(x: number, ...params: number[]): number
    cdf(x: number, ...params: number[]): number
    inv(p: number, ...params: number[]): number
  }
  interface DiscreteDist {
    pdf(k: number, ...params: number[]): number
    cdf(k: number, ...params: number[]): number
  }
  export const jStat: {
    normal: ContinuousDist
    studentt: ContinuousDist
    chisquare: ContinuousDist
    centralF: ContinuousDist
    exponential: ContinuousDist
    uniform: ContinuousDist
    binomial: DiscreteDist
    poisson: DiscreteDist
    combination(n: number, k: number): number
    factorial(n: number): number
  }
  const _default: { jStat: typeof jStat } & typeof jStat
  export default _default
}
