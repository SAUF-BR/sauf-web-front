import { ExternalLink } from 'lucide-react'
import styles from './FonteOficial.module.scss'

type FonteOficialProps = {
  url: string
  // Antes do domínio (ex.: "Página oficial do curso: uem.br")
  rotulo?: string
  className?: string
}

// "https://www.uem.br/cursos/agronomia" → "uem.br"
function obterDominio(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, '')
  } catch {
    return url
  }
}

// Link para a página de onde o dado veio, sempre em nova aba
export function FonteOficial({ url, rotulo = 'Fonte oficial', className }: FonteOficialProps) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={[styles.fonte, className ?? ''].join(' ')}
    >
      <ExternalLink size={14} aria-hidden="true" className={styles.icone} />
      <span>
        {rotulo}: <span className={styles.dominio}>{obterDominio(url)}</span>
      </span>
      <span className={styles.somenteLeitor}> (abre em nova aba)</span>
    </a>
  )
}
