
import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Carregando } from '../../components/ui/Carregando/Carregando'
import { EstadoErro } from '../../components/ui/EstadoErro/EstadoErro'
import { useCurso } from '../../features/cursos/hooks'
import { ehCursoNaoEncontrado } from '../../features/cursos/utils'
import { ROTAS } from '../../routes/paths'
import { CursoDetalheHeader } from './components/CursoDetalheHeader/CursoDetalheHeader'
import {
  NavegacaoAbas,
  type AbaCurso,
} from './components/NavegacaoAbas/NavegacaoAbas'
import { VisaoGeral } from './abas/VisaoGeral/VisaoGeral'
import { MercadoSalarios } from './abas/MercadoSalarios/MercadoSalarios'
import { CursosParecidos } from './abas/CursosParecidos/CursosParecidos'
import styles from './index.module.scss'

export default function CursoDetalhe() {
  const { cursoId } = useParams<{ cursoId: string }>()
  const [abaAtiva, setAbaAtiva] = useState<AbaCurso>('visao-geral')

  const consulta = useCurso(cursoId)
  const curso = consulta.data
  const naoEncontrado = !cursoId || ehCursoNaoEncontrado(consulta.error)

  if (consulta.isPending && !naoEncontrado) {
    return (
      <main className={styles.estado} aria-busy="true">
        <Carregando mensagem="Carregando curso…" atraso />
      </main>
    )
  }

  if (consulta.isError && !naoEncontrado) {
    return (
      <main className={styles.estado}>
        <EstadoErro
          titulo="Não foi possível carregar o curso"
          descricao={consulta.error.message}
          onTentarDeNovo={() => void consulta.refetch()}
          tentando={consulta.isFetching}
        />
      </main>
    )
  }

  if (naoEncontrado || !curso) {
    return (
      <main className={styles.estado}>
        <h1 className={styles.tituloEstado}>Curso não encontrado</h1>
        <p>Não encontramos esse curso. Ele pode ter sido removido ou o endereço está errado.</p>
        <Link to={ROTAS.cursos}>Voltar para cursos</Link>
      </main>
    )
  }

  return (
    <main className={styles.page}>
      <CursoDetalheHeader curso={curso} />

      <div className={styles.container}>
        <NavegacaoAbas
          abaAtiva={abaAtiva}
          onChange={setAbaAtiva}
        />

        <section className={styles.conteudo}>
          {abaAtiva === 'visao-geral' && <VisaoGeral curso={curso} />}

          {abaAtiva === 'mercado-salarios' && (
            <MercadoSalarios curso={curso} />
          )}

          {abaAtiva === 'cursos-parecidos' && (
            // key: trocar de curso recomeça o carrossel do início
            <CursosParecidos key={curso.id} curso={curso} />
          )}
        </section>
      </div>
    </main>
  )
}
