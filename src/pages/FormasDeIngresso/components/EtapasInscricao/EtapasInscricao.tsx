import type { EtapaIngresso } from '../../../../features/formasIngresso/types'
import { SecaoForma } from '../SecaoForma/SecaoForma'
import styles from './EtapasInscricao.module.scss'

type EtapasInscricaoProps = {
  etapas: EtapaIngresso[]
}

export function EtapasInscricao({ etapas }: EtapasInscricaoProps) {
  return (
    <SecaoForma id="como-se-inscrever" titulo="Como se inscrever, passo a passo">
      <ol className={styles.etapas}>
        {etapas.map((etapa, indice) => (
          <li key={etapa.titulo} className={styles.etapa}>
            <span className={styles.numero} aria-hidden="true">
              {String(indice + 1).padStart(2, '0')}
            </span>
            <h4 className={styles.titulo}>{etapa.titulo}</h4>
            <p className={styles.descricao}>{etapa.descricao}</p>
          </li>
        ))}
      </ol>
    </SecaoForma>
  )
}
