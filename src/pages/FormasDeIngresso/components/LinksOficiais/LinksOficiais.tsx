import { ExternalLink } from 'lucide-react'
import type { LinkOficial } from '../../../../features/formasIngresso/types'
import { SecaoForma } from '../SecaoForma/SecaoForma'
import styles from './LinksOficiais.module.scss'

type LinksOficiaisProps = {
  links: LinkOficial[]
}

export function LinksOficiais({ links }: LinksOficiaisProps) {
  return (
    <SecaoForma id="fontes-oficiais" titulo="Links e fontes oficiais">
      <ul className={styles.links}>
        {links.map((link) => (
          <li key={link.url}>
            <a href={link.url} target="_blank" rel="noreferrer" className={styles.link}>
              <span className={styles.titulo}>
                {link.titulo}
                <ExternalLink size="0.875em" aria-hidden="true" />
              </span>
              <span className={styles.descricao}>{link.descricao}</span>
              <span className={styles.oculto}> (abre em outra aba)</span>
            </a>
          </li>
        ))}
      </ul>
    </SecaoForma>
  )
}
