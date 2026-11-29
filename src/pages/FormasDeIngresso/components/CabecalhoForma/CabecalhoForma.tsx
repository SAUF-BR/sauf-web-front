import { Tag } from '../../../../components/ui/Tag/Tag'
import type { FormaIngresso } from '../../../../features/formasIngresso/types'
import styles from './CabecalhoForma.module.scss'

type CabecalhoFormaProps = Pick<FormaIngresso, 'categoria' | 'atualizadoEm' | 'nome' | 'descricao'>

// Abre o guia: é a seção "O que é" do índice da página
export function CabecalhoForma({ categoria, atualizadoEm, nome, descricao }: CabecalhoFormaProps) {
  return (
    <header id="o-que-e" className={styles.cabecalho}>
      <div className={styles.selo}>
        <Tag variant="destaque">{categoria}</Tag>
        <span className={styles.atualizacao}>Atualizado em {atualizadoEm}</span>
      </div>

      <h2 className={styles.nome}>{nome}</h2>
      <p className={styles.descricao}>{descricao}</p>
    </header>
  )
}
