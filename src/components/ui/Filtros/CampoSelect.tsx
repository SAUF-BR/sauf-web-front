import { useId } from 'react'
import { ChevronDown } from 'lucide-react'
import type { Opcao } from './tipos'
import styles from './Filtros.module.scss'

type CampoSelectProps<T extends string> = {
  rotulo: string
  valor: T | ''
  opcoes: Opcao<T>[]
  opcaoVazia: string
  onChange: (valor: T | '') => void
  disabled?: boolean
}

export function CampoSelect<T extends string>({
  rotulo,
  valor,
  opcoes,
  opcaoVazia,
  onChange,
  disabled,
}: CampoSelectProps<T>) {
  const id = useId()

  return (
    <div className={styles.campo}>
      <label htmlFor={id} className={styles.rotulo}>
        {rotulo}
      </label>

      <div className={styles.seletor}>
        <select
          id={id}
          className={styles.select}
          value={valor}
          disabled={disabled}
          onChange={(event) => onChange(event.target.value as T | '')}
        >
          <option value="">{opcaoVazia}</option>
          {opcoes.map((opcao) => (
            <option key={opcao.valor} value={opcao.valor}>
              {opcao.rotulo}
            </option>
          ))}
        </select>
        <ChevronDown size="1em" className={styles.seta} aria-hidden="true" />
      </div>
    </div>
  )
}
