import type { ReactNode } from 'react'
import { X } from 'lucide-react'
import type { ChipFiltro } from './tipos'
import styles from './Filtros.module.scss'

type PainelFiltrosProps = {
  chips: ChipFiltro[]
  onLimpar: () => void
  children: ReactNode
}

// Painel lateral das listagens: título, "Limpar (n)", chips dos filtros aplicados e os campos
export function PainelFiltros({ chips, onLimpar, children }: PainelFiltrosProps) {
  return (
    <div className={styles.painel}>
      <div className={styles.cabecalho}>
        <h2 className={styles.titulo}>Filtros</h2>
        {chips.length > 0 && (
          <button type="button" className={styles.limpar} onClick={onLimpar}>
            Limpar ({chips.length})
          </button>
        )}
      </div>

      {chips.length > 0 && (
        <ul className={styles.chips} aria-label="Filtros aplicados">
          {chips.map((chip) => (
            <li key={chip.id}>
              <button
                type="button"
                className={styles.chip}
                onClick={chip.remover}
                aria-label={`Remover filtro ${chip.rotulo}`}
              >
                {chip.rotulo}
                <X size="1em" aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      )}

      {children}
    </div>
  )
}

// Campos lado a lado no tablet e empilhados no celular e na lateral do desktop
export function LinhaCampos({ children }: { children: ReactNode }) {
  return <div className={styles.linhaCampos}>{children}</div>
}
