import { useEffect, useState } from 'react'
import { AvisoErro } from '../../../../components/ui/AvisoErro/AvisoErro'
import { Button } from '../../../../components/ui/Botao/Botao'
import type { Plano } from '../../../../features/assinatura'
import { formatarMoeda } from '../../../../lib/utils'
import styles from './ModalCheckout.module.scss'

type ModalCheckoutProps = {
  plano: Plano
  carregando: boolean
  erro?: string
  onConfirmar: (aceiteTermo: boolean) => void
  onFechar: () => void
}

/**
 * Pede o aceite do termo de maior de idade (ADR-BE-014) antes de criar a sessão
 * de checkout no Stripe. Ao confirmar, o backend devolve a URL do Checkout e o
 * navegador é redirecionado para lá.
 */
export function ModalCheckout({ plano, carregando, erro, onConfirmar, onFechar }: ModalCheckoutProps) {
  const [aceito, setAceito] = useState(false)

  // Trava o scroll da página de trás enquanto o modal está aberto
  useEffect(() => {
    const anterior = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = anterior
    }
  }, [])

  return (
    <div className={styles.fundo} onClick={onFechar}>
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="titulo-modal-checkout"
        className={styles.janela}
        onClick={(e) => e.stopPropagation()}
      >
        <header className={styles.cabecalho}>
          <h2 id="titulo-modal-checkout" className={styles.titulo}>
            Assinar {plano.nome}
          </h2>
          <p className={styles.subtitulo}>
            <strong>{formatarMoeda(plano.precoMensal)}/mês</strong> · cobrança no cartão a cada mês.
            Você pode cancelar quando quiser.
          </p>
        </header>

        <div className={styles.corpo}>
          <p className={styles.explicacao}>
            Você será redirecionado ao ambiente seguro do Stripe para informar os dados do cartão.
            Ao voltar, sua assinatura já estará ativa.
          </p>

          <label className={styles.aceite}>
            <input
              type="checkbox"
              checked={aceito}
              disabled={carregando}
              onChange={(e) => setAceito(e.target.checked)}
            />
            <span>
              Sou maior de 18 anos ou tenho autorização do meu responsável para contratar essa
              assinatura.
            </span>
          </label>

          {erro && <AvisoErro>{erro}</AvisoErro>}
        </div>

        <footer className={styles.rodape}>
          <Button variant="outline" onClick={onFechar} disabled={carregando}>
            Cancelar
          </Button>
          <Button
            variant="primary"
            onClick={() => onConfirmar(aceito)}
            disabled={!aceito || carregando}
            carregando={carregando}
          >
            Ir para o checkout
          </Button>
        </footer>
      </section>
    </div>
  )
}
