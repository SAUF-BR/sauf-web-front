import { CampoSelect } from '../../../../components/ui/Filtros'
import type { OrdemCursos } from '../../../../features/cursos'
import { Opcoes_ordem } from '../../conteudo'
import styles from './OrdenarCursos.module.scss'

type OrdenarCursosProps = {
  ordem: OrdemCursos
  onOrdenar: (ordem: OrdemCursos) => void
}

// Acima da grade; a escolha vai para a URL (?ordem=) e vale junto com a busca e os filtros
export function OrdenarCursos({ ordem, onOrdenar }: OrdenarCursosProps) {
  return (
    <div className={styles.barra}>
      <CampoSelect
        rotulo="Ordenar por"
        valor={ordem}
        opcoes={Opcoes_ordem}
        onChange={(valor) => valor && onOrdenar(valor)}
        emLinha
      />
    </div>
  )
}
