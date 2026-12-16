/**
 * Espera antes de cada nova tentativa de carregar uma foto. A API bloqueia por ~10 s depois de muitas fotos
 * seguidas, então a última tentativa já cai depois do bloqueio.
 */
export const IMAGE_RETRY_DELAYS_MS = [2000, 5000, 10000]

/** Iniciais para mostrar no lugar da foto ("Rick Sanchez" → "RS"). */
export const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter((word) => /^[\p{L}\p{N}]/u.test(word))
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase())
    .join('') || '?'

/** Endereço da foto com um parâmetro extra, para o navegador pedir de novo em vez de repetir a falha. */
export const retryUrl = (src: string, attempt: number) =>
  attempt === 0 ? src : `${src}${src.includes('?') ? '&' : '?'}retry=${attempt}`
