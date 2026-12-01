import { Link } from 'react-router-dom'
import { ROTAS } from '../../../../routes/paths'
import styles from './CreditoQuestoes.module.scss'

// Nova aba: sair da tela no meio de uma questão perderia a alternativa marcada
export function CreditoQuestoes() {
  return (
    <p className={styles.credito}>
      Questões do ENEM · INEP, adaptadas do dataset maritaca-ai/enem ·{' '}
      <Link to={ROTAS.creditos} target="_blank" rel="noopener" className={styles.link}>
        Fontes e créditos
        <span className={styles.somenteLeitor}> (abre em nova aba)</span>
      </Link>
    </p>
  )
}
