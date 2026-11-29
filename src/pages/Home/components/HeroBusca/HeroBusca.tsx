import { useNavigate } from 'react-router-dom'
import { BarraBusca } from '../../../../components/ui/BarraBusca/BarraBusca'
import { ROTAS } from '../../../../routes/paths'
import styles from './HeroBusca.module.scss'

type HeroBuscaProps = {
  primeiroNome?: string
}

export function HeroBusca({ primeiroNome }: HeroBuscaProps) {
  const navigate = useNavigate()

  function handleBuscar(termo: string) {
    navigate(termo ? ROTAS.busca(termo) : ROTAS.cursos)
  }

  return (
    <div className={styles.hero}>
      {primeiroNome && <p className={styles.saudacao}>Olá, {primeiroNome}</p>}

      <h1 className={styles.titulo}>
        Escolha seu futuro com <em className={styles.destaque}>informação, não achismo.</em>
      </h1>

      <div className={styles.busca}>
        <BarraBusca
          rotulo="Buscar cursos"
          placeholder="Busque um curso, como Medicina ou Direito"
          onBuscar={handleBuscar}
        />
      </div>
    </div>
  )
}
