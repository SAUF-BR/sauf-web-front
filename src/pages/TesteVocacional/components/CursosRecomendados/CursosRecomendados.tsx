import { Link } from 'react-router-dom'
import { CursoCard, useAreas, useCursosPorArea } from '../../../../features/cursos'
import { FavoritarCurso } from '../../../../features/favoritos'
import { ROTAS } from '../../../../routes/paths'
import styles from './CursosRecomendados.module.scss'

type CursosRecomendadosProps = {
  // Area do teste vocacional: 'tecnologia' | 'saude' | 'educacao'
  area: string
}

// Mapeamento das 3 áreas do teste vocacional para o código Cine do catálogo (Censo).
// Precisamos traduzir porque a API de cursos filtra por UUID da `area`, não pelo nome do enum.
const CODIGO_CINE_POR_AREA_VOCACIONAL: Record<string, string> = {
  tecnologia: '06', // Computação e Tecnologias da Informação e Comunicação (TIC)
  saude: '09', // Saúde e bem-estar
  educacao: '01', // Educação
}

export function CursosRecomendados({ area }: CursosRecomendadosProps) {
  const areas = useAreas()
  const codigoCine = CODIGO_CINE_POR_AREA_VOCACIONAL[area]
  const areaId = areas.data?.find((a) => a.codigoCine === codigoCine)?.id

  const { data } = useCursosPorArea(areaId)

  return (
    <section aria-labelledby="cursos-recomendados">
      <div className={styles.cabecalho}>
        <div>
          <h2 id="cursos-recomendados" className={styles.titulo}>
            Cursos recomendados para você
          </h2>
          <p className={styles.subtitulo}>Baseado no seu resultado</p>
        </div>

        {areaId && data && data.total > 0 && (
          <Link to={ROTAS.busca(areaId)} className={styles.verTodos}>
            Ver todos os {data.total} <span aria-hidden="true">→</span>
          </Link>
        )}
      </div>

      <ul className={styles.grade}>
        {data?.cursos.map((curso) => (
          <li key={curso.id}>
            <CursoCard curso={curso} acao={<FavoritarCurso curso={curso} />} />
          </li>
        ))}
      </ul>
    </section>
  )
}
