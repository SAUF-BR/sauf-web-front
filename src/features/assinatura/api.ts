import { apiClient } from '../../lib/api/client'
import { endpoints } from '../../lib/api/endpoints'
import type { PlanoAssinatura } from '../../types'
import type { Assinatura, Plano } from './types'

export async function getPlanos(): Promise<Plano[]> {
  const { data } = await apiClient.get<Plano[]>(endpoints.assinatura.planos)
  return data
}

// Sem assinatura a API responde 204 sem corpo: o axios entrega '' e aqui vira null
export async function getAssinaturaAtual(): Promise<Assinatura | null> {
  const { data } = await apiClient.get<Assinatura | ''>(endpoints.assinatura.atual)
  return data || null
}

/** Assinar/trocar de plano agora passa pelo Stripe (ADR-BE-014 / D-79): o PUT antigo responde 409. */
export async function criarCheckoutAssinatura(
  plano: PlanoAssinatura,
  aceiteTermo: boolean,
): Promise<{ url: string }> {
  const { data } = await apiClient.post<{ url: string }>(endpoints.assinatura.checkout, {
    plano,
    aceiteTermo,
  })
  return data
}

/**
 * Customer Portal do Stripe: usuário com assinatura ativa troca de plano, atualiza cartão ou
 * baixa fatura por lá (ADR-BE-014). O backend devolve a URL de sessão do portal.
 */
export async function abrirPortalAssinatura(): Promise<{ url: string }> {
  const { data } = await apiClient.post<{ url: string }>(endpoints.assinatura.portal)
  return data
}

export async function cancelarAssinatura(): Promise<void> {
  await apiClient.post(endpoints.assinatura.cancelar)
}

export async function reativarAssinatura(): Promise<void> {
  await apiClient.post(endpoints.assinatura.reativar)
}
