import { useId, useState } from 'react'
import { separarParagrafos } from '../../../../features/cursos'
import styles from './TextoDoSite.module.scss'

type TextoDoSiteProps = {
  // Texto puro vindo do site da universidade (sem HTML)
  texto: string
  // Acima de quantos caracteres o texto começa recolhido
  limite?: number
}

// Parágrafos do site com as quebras de linha preservadas; textos longos começam recolhidos
// (alguns sites mandam tudo num parágrafo só, então o corte é pela altura, não por parágrafo)
export function TextoDoSite({ texto, limite = 700 }: TextoDoSiteProps) {
  const id = useId()
  const [aberto, setAberto] = useState(false)
  const longo = texto.length > limite
  const recolhido = longo && !aberto

  return (
    <div className={styles.texto}>
      <div id={id} className={recolhido ? styles.recolhido : undefined}>
        {separarParagrafos(texto).map((paragrafo, indice) => (
          <p key={indice}>{paragrafo}</p>
        ))}
      </div>

      {longo && (
        <button
          type="button"
          className={styles.alternar}
          aria-expanded={aberto}
          aria-controls={id}
          onClick={() => setAberto((valor) => !valor)}
        >
          {aberto ? 'Mostrar menos' : 'Ler texto completo'}
        </button>
      )}
    </div>
  )
}
