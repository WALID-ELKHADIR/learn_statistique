/** Virgule décimale française : 0,62 devient 0{,}62 (pas d'espace parasite dans KaTeX). */
export const frTex = (tex: string) => tex.replace(/(\d),(?=\d)/g, '$1{,}')
