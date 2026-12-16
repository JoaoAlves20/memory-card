// A API fica atrás da Cloudflare e limita pedidos seguidos: depois de muitas fotos carregadas de uma vez, recusa
// pedidos novos por uns 10 segundos (429, que o navegador mostra como erro de CORS). As consultas tentam de novo
// com espera crescente, cobrindo ~15 segundos, antes de mostrar erro.
export const RETRY_DELAYS_MS = [1500, 3000, 4500, 6000]

export const retryDelay = (attempt: number): number =>
  RETRY_DELAYS_MS[Math.min(attempt, RETRY_DELAYS_MS.length - 1)] ?? 6000

export const queryRetry = {
  retry: RETRY_DELAYS_MS.length,
  retryDelay,
}
