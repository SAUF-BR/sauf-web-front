import { Card } from '../../../../components/ui/Card/Card'
import type { IndicadorIngresso } from '../../../../features/formasIngresso/types'
import styles from './IndicadoresForma.module.scss'

type IndicadoresFormaProps = {
  indicadores: IndicadorIngresso[]
}

export function IndicadoresForma({ indicadores }: IndicadoresFormaProps) {
  return (
    <dl className={styles.indicadores}>
      {indicadores.map((indicador) => (
        <Card key={indicador.titulo} className={styles.indicador}>
          <dt className={styles.rotulo}>{indicador.titulo}</dt>
          <dd className={styles.valor}>{indicador.valor}</dd>
        </Card>
      ))}
    </dl>
  )
}
