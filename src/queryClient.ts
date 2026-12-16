import { QueryClient } from '@tanstack/react-query'
import { queryRetry } from './api/retry'

/** Cache de 30 min e novas tentativas espaçadas (a API limita pedidos em sequência). */
export function createQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: { ...queryRetry, staleTime: 1000 * 60 * 30, refetchOnWindowFocus: false },
    },
  })
}
