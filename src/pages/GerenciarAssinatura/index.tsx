import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { EstadoConsulta } from '../../components/ui/EstadoConsulta/EstadoConsulta'
import {
  compararPlano,
  obterSituacao,
  planoGratuito,
  recursosNovos,
  useAbrirPortalAssinatura,
  useAssinarComCheckout,
  useAssinaturaAtual,
  useCancelarAssinatura,
  usePlanos,
  useReativarAssinatura,
  type Plano,
} from '../../features/assinatura'
import { ROTAS } from '../../routes/paths'
import { Trilha } from '../Simulados/compartilhados/Trilha/Trilha'
import { CartaoCancelamento } from './components/CartaoCancelamento/CartaoCancelamento'
import { CartaoPlano } from './components/CartaoPlano/CartaoPlano'
import { ModalCheckout } from './components/ModalCheckout/ModalCheckout'
import { ResumoAssinatura } from './components/ResumoAssinatura/ResumoAssinatura'
import { TEXTOS_CABECALHO } from './conteudo'
import styles from './index.module.scss'

export default function GerenciarAssinatura() {
  const consultaPlanos = usePlanos()
  const consultaAssinatura = useAssinaturaAtual()
  const checkout = useAssinarComCheckout()
  const portal = useAbrirPortalAssinatura()
  const cancelar = useCancelarAssinatura()
  const reativar = useReativarAssinatura()
  const [planoEscolhido, setPlanoEscolhido] = useState<Plano | null>(null)
  const avisoRetorno = useAvisoRetornoCheckout()
  const ocupado = checkout.isPending || portal.isPending || reativar.isPending || cancelar.isPending

  return (
    <main>
      {/* Até as duas consultas chegarem não dá para saber a situação; sem isso a tela
          "piscaria" como se a pessoa não tivesse assinatura */}
      <EstadoConsulta
        consultas={[consultaPlanos, consultaAssinatura]}
        mensagemCarregando="Carregando sua assinatura…"
        tituloErro="Não foi possível carregar os planos"
        className={styles.estado}
      >
        {([planos, assinatura]) => {
          // Único ponto de decisão da tela: tudo abaixo depende só destes valores
          const situacao = obterSituacao(assinatura)
          const planoAtual = planos.find((plano) => plano.id === assinatura?.plano)
          const planoFree = planos.find(planoGratuito)
          const textos =
            TEXTOS_CABECALHO[situacao === 'sem-assinatura' ? 'semAssinatura' : 'assinante']

          // Quem já assina e quer trocar de plano (upgrade/downgrade) vai pelo portal do Stripe —
          // criar novo checkout é recusado pelo backend (ADR-BE-014: proration no portal).
          const temAssinaturaPaga = situacao === 'ativa' || situacao === 'cancelamento-agendado'

          // O erro aparece no cartão onde a pessoa clicou: o plano escolhido ou,
          // para reativar, o plano atual
          function erroDoCartao(planoId: string) {
            if (checkout.isError && checkout.variables?.plano === planoId) {
              return checkout.error.message
            }
            if (portal.isError && planoId !== planoAtual?.id && planoId !== planoFree?.id) {
              return portal.error.message
            }
            if (reativar.isError && planoId === planoAtual?.id) return reativar.error.message
            if (cancelar.isError && planoId === planoFree?.id) return cancelar.error.message
          }

          // O indicador aparece no botão do cartão clicado, pelo mesmo critério do erro
          function carregandoNoCartao(planoId: string) {
            if (checkout.isPending) return checkout.variables?.plano === planoId
            if (portal.isPending && planoId !== planoAtual?.id && planoId !== planoFree?.id) {
              return true
            }
            if (reativar.isPending) return planoId === planoAtual?.id
            return cancelar.isPending && planoId === planoFree?.id
          }

          // Free = cancelar o plano pago; assinar pela primeira vez abre o modal de checkout
          // e aceita o termo; upgrade/downgrade de quem já assina vai pelo portal do Stripe.
          function escolher(plano: Plano) {
            if (planoGratuito(plano)) {
              cancelar.mutate()
            } else if (temAssinaturaPaga) {
              portal.mutate()
            } else {
              setPlanoEscolhido(plano)
            }
          }

          return (
            <>
              {avisoRetorno && <div className={styles.avisoRetorno}>{avisoRetorno}</div>}

              <section className={styles.cabecalho}>
                <div className={styles.cabecalhoConteudo}>
                  <div>
                    {/* Volta para a tela anterior; aberta direto, leva ao perfil */}
                    <Trilha
                      itens={[{ rotulo: 'Minha conta', para: ROTAS.perfil }, { rotulo: 'Assinatura' }]}
                      voltarPara={ROTAS.perfil}
                      semFundo
                    />

                    <h1 className={styles.titulo}>{textos.titulo}</h1>
                    <p className={styles.descricao}>{textos.descricao}</p>
                  </div>

                  {assinatura && planoAtual && (
                    <ResumoAssinatura assinatura={assinatura} plano={planoAtual} />
                  )}
                </div>
              </section>

              <div className={styles.conteudo}>
                <ul className={styles.planos}>
                  {planos.map((plano, _indice, todos) => (
                    <li key={plano.id}>
                      <CartaoPlano
                        plano={plano}
                        relacao={compararPlano(plano, planoAtual)}
                        situacao={situacao}
                        planoAtual={planoAtual}
                        renovaEm={assinatura?.renovaEm}
                        recursosNovos={recursosNovos(plano, todos)}
                        desabilitado={ocupado}
                        carregando={carregandoNoCartao(plano.id)}
                        erro={erroDoCartao(plano.id)}
                        onEscolher={() => escolher(plano)}
                        onReativar={() => reativar.mutate()}
                      />
                    </li>
                  ))}
                </ul>

                {situacao === 'ativa' && assinatura && planoAtual && (
                  <div className={styles.rodape}>
                    <CartaoCancelamento
                      plano={planoAtual}
                      acessoAte={assinatura.renovaEm}
                      cancelando={cancelar.isPending}
                      erro={cancelar.error?.message}
                      onConfirmar={() => cancelar.mutate()}
                    />
                  </div>
                )}
              </div>

              {planoEscolhido && (
                <ModalCheckout
                  plano={planoEscolhido}
                  carregando={checkout.isPending}
                  erro={checkout.isError ? checkout.error.message : undefined}
                  onConfirmar={(aceiteTermo) =>
                    checkout.mutate({ plano: planoEscolhido.id, aceiteTermo })
                  }
                  onFechar={() => {
                    checkout.reset()
                    setPlanoEscolhido(null)
                  }}
                />
              )}
            </>
          )
        }}
      </EstadoConsulta>
    </main>
  )
}

/**
 * Quando o usuário volta do Checkout do Stripe, a URL traz {@code ?checkout=sucesso|cancelado}.
 * Mostramos um aviso curto e limpamos o parâmetro para não repetir no refresh.
 */
function useAvisoRetornoCheckout() {
  const [params, setParams] = useSearchParams()
  const checkoutParam = params.get('checkout')

  useEffect(() => {
    if (!checkoutParam) return
    const timer = setTimeout(() => {
      const atuais = new URLSearchParams(params)
      atuais.delete('checkout')
      setParams(atuais, { replace: true })
    }, 6000)
    return () => clearTimeout(timer)
  }, [checkoutParam, params, setParams])

  if (checkoutParam === 'sucesso') {
    return 'Pagamento confirmado! Sua assinatura foi ativada. Pode levar alguns segundos para aparecer.'
  }
  if (checkoutParam === 'cancelado') {
    return 'Você cancelou o checkout. Você pode tentar de novo quando quiser.'
  }
  return null
}
