import { Check } from 'lucide-react'
import { SecaoForma } from '../SecaoForma/SecaoForma'
import styles from './RequisitosForma.module.scss'

type RequisitosFormaProps = {
  requisitos: string[]
}

export function RequisitosForma({ requisitos }: RequisitosFormaProps) {
  return (
    <SecaoForma id="quem-pode-participar" titulo="Quem pode participar">
      <ul className={styles.requisitos}>
        {requisitos.map((requisito) => (
          <li key={requisito} className={styles.requisito}>
            <span className={styles.marca} aria-hidden="true">
              <Check size="1em" strokeWidth={3} />
            </span>
            {requisito}
          </li>
        ))}
      </ul>
    </SecaoForma>
  )
}
