import { ChevronDown } from 'lucide-react'
import type { FormaIngresso } from '../../../../features/formasIngresso/types'
import { SecaoForma } from '../SecaoForma/SecaoForma'
import styles from './PerguntasFrequentes.module.scss'

type PerguntasFrequentesProps = {
  perguntas: FormaIngresso['perguntasFrequentes']
}

export function PerguntasFrequentes({ perguntas }: PerguntasFrequentesProps) {
  return (
    <SecaoForma id="perguntas-frequentes" titulo="Perguntas frequentes">
      <div className={styles.perguntas}>
        {perguntas.map((item) => (
          <details key={item.pergunta} className={styles.pergunta}>
            <summary className={styles.resumo}>
              {item.pergunta}
              <ChevronDown size="1em" className={styles.seta} aria-hidden="true" />
            </summary>
            <p className={styles.resposta}>{item.resposta}</p>
          </details>
        ))}
      </div>
    </SecaoForma>
  )
}
