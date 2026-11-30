import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import type { PlanoAssinatura } from '../../types'
import { useUsuarioAtual } from '../auth'
import {
  abrirPortalAssinatura,
  cancelarAssinatura,
  criarCheckoutAssinatura,
  getAssinaturaAtual,
  getPlanos,
  reativarAssinatura,
} from './api'

// Só em desenvolvimento (.env.development): libera as telas de assinante sem pagamento.
// Ainda é preciso entrar na conta, porque a API dos simulados exige login.
const ASSINATURA_SIMULADA = import.meta.env.VITE_MOCK_ASSINATURA === 'true'

export const assinaturaKeys = {
  all: ['assinatura'] as const,
  planos: () => [...assinaturaKeys.all, 'planos'] as const,
  atual: () => [...assinaturaKeys.all, 'atual'] as const,
}

export function usePlanos() {
  return useQuery({
    queryKey: assinaturaKeys.planos(),
    queryFn: getPlanos,
    staleTime: 30 * 60 * 1000,
  })
}

// `enabled: false` para visitantes: sem conta não há assinatura para buscar
export function useAssinaturaAtual({ enabled = true }: { enabled?: boolean } = {}) {
  return useQuery({
    queryKey: assinaturaKeys.atual(),
    queryFn: getAssinaturaAtual,
    enabled,
  })
}

/**
 * Se a pessoa tem assinatura vigente (a API responde 204 quando não tem, D-56).
 * Visitante conta como sem assinatura. `isPending` fica true enquanto ainda não dá
 * para saber, para as rotas não redirecionarem antes da hora.
 */
export function useTemAssinaturaAtiva() {
  const { data: usuario, isPending: carregandoUsuario } = useUsuarioAtual()
  const consulta = useAssinaturaAtual({ enabled: !!usuario })
  // Sem resposta da API não dá para saber se assina: a tela avisa em vez de mandar ao paywall
  const semResposta = { erro: null, tentarDeNovo: () => {}, tentando: false }

  if (carregandoUsuario) return { ativa: false, isPending: true, ...semResposta }
  if (!usuario) return { ativa: false, isPending: false, ...semResposta }
  if (ASSINATURA_SIMULADA) return { ativa: true, isPending: false, ...semResposta }

  return {
    ativa: !!consulta.data,
    isPending: consulta.isPending,
    erro: consulta.isError && consulta.data === undefined ? consulta.error : null,
    tentarDeNovo: () => void consulta.refetch(),
    tentando: consulta.isFetching,
  }
}

// Depois de qualquer tentativa de mudança, recarrega a assinatura (selo "Seu plano", resumo
// e acesso). No sucesso, a ação só termina depois de recarregar, para o botão não liberar
// com dados antigos. No erro, a mensagem aparece na hora e a recarga segue em segundo plano
// (um 409 indica que a tela estava desatualizada).
function useRecarregarAssinatura() {
  const queryClient = useQueryClient()
  const recarregar = () => queryClient.invalidateQueries({ queryKey: assinaturaKeys.atual() })

  return {
    onSuccess: recarregar,
    onError: () => {
      void recarregar()
    },
  }
}

/**
 * Cria a sessão de checkout no Stripe e redireciona o navegador para a página
 * hospedada. O usuário volta ao app em {@code /perfil/assinatura?checkout=sucesso|cancelado}.
 * Exige o aceite do termo de maior de idade (ADR-BE-014).
 */
export function useAssinarComCheckout() {
  return useMutation({
    mutationFn: ({ plano, aceiteTermo }: { plano: PlanoAssinatura; aceiteTermo: boolean }) =>
      criarCheckoutAssinatura(plano, aceiteTermo),
    onSuccess: ({ url }) => {
      window.location.href = url
    },
  })
}

/**
 * Abre o Customer Portal do Stripe: usado para trocar de plano (upgrade/downgrade),
 * atualizar o cartão ou baixar faturas. É o caminho oficial quando já existe assinatura
 * ativa — criar novo checkout para quem já assina é recusado pelo backend.
 */
export function useAbrirPortalAssinatura() {
  return useMutation({
    mutationFn: abrirPortalAssinatura,
    onSuccess: ({ url }) => {
      window.location.href = url
    },
  })
}

export function useCancelarAssinatura() {
  const recarregar = useRecarregarAssinatura()

  return useMutation({ mutationFn: cancelarAssinatura, ...recarregar })
}

export function useReativarAssinatura() {
  const recarregar = useRecarregarAssinatura()

  return useMutation({ mutationFn: reativarAssinatura, ...recarregar })
}
