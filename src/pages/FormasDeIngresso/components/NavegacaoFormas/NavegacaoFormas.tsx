import { SECOES } from '../../../../features/formasIngresso/secoes'
import type { FormaIngresso, FormaIngressoId } from '../../../../features/formasIngresso/types'
import styles from './NavegacaoFormas.module.scss'

type NavegacaoFormasProps = {
  formas: FormaIngresso[]
  formaSelecionada: FormaIngressoId
  onSelecionar: (id: FormaIngressoId) => void
}

export function NavegacaoFormas({ formas, formaSelecionada, onSelecionar }: NavegacaoFormasProps) {
  return (
    <div className={styles.painel}>
      <nav aria-labelledby="titulo-formas">
        <h2 id="titulo-formas" className={styles.titulo}>
          Formas de ingresso
        </h2>

        <ul className={styles.formas}>
          {formas.map((forma) => {
            const ativa = forma.id === formaSelecionada

            return (
              <li key={forma.id}>
                <button
                  type="button"
                  className={`${styles.forma} ${ativa ? styles.ativa : ''}`}
                  aria-pressed={ativa}
                  onClick={() => onSelecionar(forma.id)}
                >
                  <span className={styles.nome}>{forma.nome}</span>
                  <span className={styles.subtitulo}>{forma.subtitulo}</span>
                </button>
              </li>
            )
          })}
        </ul>
      </nav>

      <nav aria-labelledby="titulo-nesta-pagina" className={styles.nestaPagina}>
        <h2 id="titulo-nesta-pagina" className={styles.titulo}>
          Nesta página
        </h2>

        <ul className={styles.secoes}>
          {SECOES.map((secao) => (
            <li key={secao.id}>
              <a href={`#${secao.id}`} className={styles.secao}>
                {secao.titulo}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  )
}
