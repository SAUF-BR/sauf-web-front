import type { ReactNode } from 'react'
import { Carregando } from '../components/ui/Carregando/Carregando'
import { EstadoErro } from '../components/ui/EstadoErro/EstadoErro'
import { useTemAssinaturaAtiva } from '../features/assinatura'
import { useUsuarioAtual } from '../features/auth'
import { ErroConta } from '../features/auth/components/ErroConta/ErroConta'

type ConferindoAcessoProps = {
  // Mostrado quando já se sabe se a pessoa entrou e se assina
  children: (acesso: { ativa: boolean }) => ReactNode
}

// Espera comum das rotas que dependem da assinatura: carregando enquanto confere e
// erro com "Tentar de novo" quando a API não responde, em vez de tela em branco
// ou de mandar ao paywall quem pode ser assinante
export function ConferindoAcesso({ children }: ConferindoAcessoProps) {
  const usuario = useUsuarioAtual()
  const { ativa, isPending, erro, tentarDeNovo, tentando } = useTemAssinaturaAtiva()

  if (isPending) return <Carregando mensagem="Conferindo seu acesso…" atraso />

  if (usuario.isError && usuario.data === undefined) return <ErroConta />

  if (erro) {
    return (
      <EstadoErro
        titulo="Não foi possível conferir sua assinatura"
        descricao={erro.message}
        onTentarDeNovo={tentarDeNovo}
        tentando={tentando}
      />
    )
  }

  return children({ ativa })
}
