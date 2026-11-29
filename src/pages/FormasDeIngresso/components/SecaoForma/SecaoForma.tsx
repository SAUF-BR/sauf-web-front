import type { ReactNode } from 'react'
import styles from './SecaoForma.module.scss'

type SecaoFormaProps = {
  // Âncora usada no "Nesta página"
  id: string
  titulo: string
  children: ReactNode
}

export function SecaoForma({ id, titulo, children }: SecaoFormaProps) {
  return (
    <section className={styles.secao} id={id} aria-labelledby={`${id}-titulo`}>
      <h3 id={`${id}-titulo`} className={styles.titulo}>
        {titulo}
      </h3>
      {children}
    </section>
  )
}
