import { Check } from 'lucide-react'
import { formatarInteiro } from '../../../lib/utils'
import type { Opcao } from './tipos'
import styles from './Filtros.module.scss'

type GrupoCheckboxProps<T extends string> = {
  titulo: string
  opcoes: Opcao<T>[]
  selecionados: T[]
  onAlternar: (valor: T) => void
  // Quantidade de resultados ao lado de cada opção (opcional)
  contar?: (valor: T) => number
}

export function GrupoCheckbox<T extends string>({
  titulo,
  opcoes,
  selecionados,
  onAlternar,
  contar,
}: GrupoCheckboxProps<T>) {
  return (
    <fieldset className={styles.grupo}>
      <legend className={styles.rotulo}>{titulo}</legend>

      <ul>
        {opcoes.map((opcao) => (
          <li key={opcao.valor}>
            <label className={styles.linha}>
              <input
                type="checkbox"
                className={styles.input}
                checked={selecionados.includes(opcao.valor)}
                onChange={() => onAlternar(opcao.valor)}
              />
              <span className={styles.caixa} aria-hidden="true">
                <Check size="1em" strokeWidth={3} />
              </span>
              <span className={styles.opcao}>{opcao.rotulo}</span>
              {contar && (
                <span className={styles.contagem}>{formatarInteiro(contar(opcao.valor))}</span>
              )}
            </label>
          </li>
        ))}
      </ul>
    </fieldset>
  )
}
