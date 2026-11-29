import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ROTAS } from '../../../routes/paths'
import styles from './CabecalhoListagem.module.scss'

type CabecalhoListagemProps = {
  titulo: string
  // Linha abaixo do título (ex.: total de resultados)
  contador?: ReactNode
}

export function CabecalhoListagem({ titulo, contador }: CabecalhoListagemProps) {
  return (
    <div>
      <nav aria-label="Você está em">
        <ol className={styles.trilhaLista}>
          <li>
            <Link to={ROTAS.inicio} className={styles.trilhaLink}>
              Início
            </Link>
          </li>
          <li aria-current="page" className={styles.trilhaAtual}>
            {titulo}
          </li>
        </ol>
      </nav>

      <h1 className={styles.titulo}>{titulo}</h1>

      {contador && <p className={styles.contador}>{contador}</p>}
    </div>
  )
}

// Número em destaque dentro do contador
export function TotalDestaque({ children }: { children: ReactNode }) {
  return <strong className={styles.contadorTotal}>{children}</strong>
}
