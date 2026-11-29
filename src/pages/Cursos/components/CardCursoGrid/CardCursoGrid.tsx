import { Link } from 'react-router-dom'
import { Card } from '../../../../components/ui/Card/Card'
import { Imagem } from '../../../../components/ui/Imagem/Imagem'
import { Tag } from '../../../../components/ui/Tag/Tag'
import { formatarDuracao, ROTULO_MODALIDADE, type Curso } from '../../../../features/cursos'
import { FavoritarCurso } from '../../../../features/favoritos'
import { formatarInteiro, formatarNumero } from '../../../../lib/utils'
import { ROTAS } from '../../../../routes/paths'
import styles from './CardCursoGrid.module.scss'

type CardCursoGridProps = {
  curso: Curso
}

// Mesmo desenho do card de universidade: cabeçalho com imagem, selos, números e o botão
export function CardCursoGrid({ curso }: CardCursoGridProps) {
  return (
    <Card className={styles.card}>
      <div className={styles.cabecalho}>
        <Imagem
          src={curso.imagemUrl}
          alt={`Imagem do curso de ${curso.nome}`}
          rotuloPlaceholder="curso"
          className={styles.imagem}
        />

        <div className={styles.info}>
          <h3 className={styles.nome} title={curso.nome}>
            {curso.nome}
          </h3>
          <p className={styles.area}>{curso.area}</p>
        </div>

        <FavoritarCurso curso={curso} className={styles.favorito} />
      </div>

      <ul className={styles.badges} aria-label="Características do curso">
        {curso.modalidades.map((modalidade) => (
          <li key={modalidade}>
            <Tag>{ROTULO_MODALIDADE[modalidade]}</Tag>
          </li>
        ))}
        <li>
          <Tag>{formatarDuracao(curso.duracaoSemestresMin, curso.duracaoSemestresMax)}</Tag>
        </li>
      </ul>

      <dl className={styles.numeros}>
        <div className={styles.numero}>
          <dt className={styles.numeroRotulo}>Universidades</dt>
          <dd className={styles.numeroValor}>{formatarInteiro(curso.totalUniversidades)}</dd>
        </div>
        <div className={styles.numero}>
          <dt className={styles.numeroRotulo}>Nota de corte Sisu</dt>
          <dd className={styles.numeroValor}>
            {curso.notaCorteSisu !== null ? formatarNumero(curso.notaCorteSisu) : '—'}
          </dd>
        </div>
      </dl>

      <Link
        to={ROTAS.cursoDetalhe(curso.id)}
        className={styles.botao}
        aria-label={`Ver curso ${curso.nome}`}
      >
        Ver curso
      </Link>
    </Card>
  )
}
