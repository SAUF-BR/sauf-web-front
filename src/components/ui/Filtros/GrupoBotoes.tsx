import type { Opcao } from './tipos'
import styles from './Filtros.module.scss'

type GrupoBotoesProps<T extends string> = {
  titulo: string
  opcoes: Opcao<T>[]
  selecionado: T
  onSelecionar: (valor: T) => void
}

// Escolha única em botões (ex.: nota MEC, duração)
export function GrupoBotoes<T extends string>({
  titulo,
  opcoes,
  selecionado,
  onSelecionar,
}: GrupoBotoesProps<T>) {
  return (
    <fieldset className={styles.grupo}>
      <legend className={styles.rotulo}>{titulo}</legend>
      <div className={styles.botoes}>
        {opcoes.map((opcao) => {
          const ativo = opcao.valor === selecionado

          return (
            <button
              key={opcao.valor}
              type="button"
              aria-pressed={ativo}
              className={`${styles.botao} ${ativo ? styles.ativo : ''}`}
              onClick={() => onSelecionar(opcao.valor)}
            >
              {opcao.rotulo}
            </button>
          )
        })}
      </div>
    </fieldset>
  )
}
