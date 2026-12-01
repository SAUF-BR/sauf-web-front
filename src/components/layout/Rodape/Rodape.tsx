import { Link } from 'react-router-dom'
import { ROTAS } from '../../../routes/paths'
import styles from './Rodape.module.scss'

export function Rodape() {
  return (
    <footer className={styles.rodape}>
      <div className={styles.conteudo}>
        <p className={styles.texto}>
          Questões do ENEM 2022 a 2024: INEP. Textos adaptados do dataset maritaca-ai/enem
          (Apache-2.0), com gabarito conferido nos microdados do INEP.
        </p>
        <Link to={ROTAS.creditos} className={styles.link}>
          Fontes e créditos
        </Link>
      </div>
    </footer>
  )
}
