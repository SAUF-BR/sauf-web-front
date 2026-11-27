
import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'

import { useOfertasListagem } from '../../features/cursos/hooks'
import type { FiltrosCursosParams } from '../../features/cursos/api'

import { CursoListCard } from './components/CursoListCard/CursoListCard'
import styles from './index.module.scss'

import { Titulo } from '../../components/ui/Titulo/Titulo'
import { FiltrosCursos } from './components/FiltroCursos/FiltroCursos'
import { Breadcrumb } from '../../components/ui/Breadcrumb/Breadcrumb'

export default function Cursos() {
  const [searchParams] = useSearchParams()

  const buscaUrl = searchParams.get('busca') ?? ''

  const [paginaAtual, setPaginaAtual] = useState(0)

  const [filtros, setFiltros] = useState<FiltrosCursosParams>(() => ({
    ...(buscaUrl ? { busca: buscaUrl } : {}),
  }))

  // Atualiza os filtros quando a URL mudar
  useEffect(() => {
    setFiltros((filtrosAtuais) => ({
      ...filtrosAtuais,
      busca: buscaUrl || undefined,
    }))

    setPaginaAtual(0)
  }, [buscaUrl])

  const { data, isLoading, isError } = useOfertasListagem(
    paginaAtual,
    filtros,
  )

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
  }, [paginaAtual, filtros])

  function aplicarFiltros(novosFiltros: FiltrosCursosParams) {
    setFiltros(novosFiltros)
    setPaginaAtual(0)
  }

  return (
    <main className={styles.page}>
      <header className={styles.pageHeader}>
        <Breadcrumb
          itens={[
            { rotulo: 'Início', para: '/' },
            { rotulo: 'Cursos' },
          ]}
        />

        <Titulo
          titulo="Cursos"
          subtitulo={
            isLoading
              ? 'Carregando cursos...'
              : `${data?.totalElements ?? 0} ofertas encontradas`
          }
        />
      </header>

      <aside>
        <FiltrosCursos
          onAplicar={aplicarFiltros}
          filtrosIniciais={filtros}
        />
      </aside>

      <section className={styles.grid}>
        {isLoading && <p>Carregando ofertas...</p>}

        {isError && (
          <p>Não foi possível carregar as ofertas. Tente novamente.</p>
        )}

        {data?.content.map((oferta) => (
          <CursoListCard key={oferta.id} oferta={oferta} />
        ))}

        {!isLoading && !isError && data?.content.length === 0 && (
          <p>Nenhuma oferta encontrada.</p>
        )}

        {data && data.totalPages > 1 && (
          <nav
            className={styles.pagination}
            aria-label="Paginação das ofertas"
          >
            <button
              type="button"
              className={styles.paginationButton}
              disabled={paginaAtual === 0 || isLoading}
              onClick={() => setPaginaAtual((pagina) => pagina - 1)}
            >
              Anterior
            </button>

            <span className={styles.paginationInfo}>
              Página {paginaAtual + 1} de {data.totalPages}
            </span>

            <button
              type="button"
              className={styles.paginationButton}
              disabled={paginaAtual >= data.totalPages - 1 || isLoading}
              onClick={() => setPaginaAtual((pagina) => pagina + 1)}
            >
              Próxima
            </button>
          </nav>
        )}
      </section>
    </main>
  )
}
