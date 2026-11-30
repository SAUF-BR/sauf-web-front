import { apiClient } from '../../lib/api/client'
import { endpoints } from '../../lib/api/endpoints'
import type { Notificacao } from './types'

export async function getTotalNotificacoesNaoLidas(): Promise<number> {
  const { data } = await apiClient.get<{ total: number }>(endpoints.notificacoes.naoLidas)
  return data.total
}

export async function getNotificacoes(): Promise<Notificacao[]> {
  const { data } = await apiClient.get<Notificacao[]>(endpoints.notificacoes.lista)
  return data
}

export async function marcarTodasComoLidas(): Promise<void> {
  await apiClient.patch(endpoints.notificacoes.marcarTodasComoLidas)
}
