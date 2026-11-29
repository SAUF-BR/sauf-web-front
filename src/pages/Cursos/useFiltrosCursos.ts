import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useAreas, useCursos, useTotalCursos, type FiltrosCursosParams } from '../../features/cursos'
import { useCidadesComUniversidade } from '../../features/universidades'
import { Filtros_vazios, type Filtros } from './conteudo'

function paraApi(filtros: Filtros, busca: string): FiltrosCursosParams {
  return {
    busca,
    area: filtros.area || undefined,
    uf: filtros.estado || undefined,
    cidade: filtros.cidade || undefined,
    modalidade: filtros.modalidade === 'todas' ? undefined : filtros.modalidade,
    grau: filtros.grau === 'todos' ? undefined : filtros.grau,
    duracaoSemestres: filtros.duracao === 'todas' ? undefined : Number(filtros.duracao),
    notaCorteMax: filtros.notaCorte === 'qualquer' ? undefined : Number(filtros.notaCorte),
  }
}

export function useFiltrosCursos() {
  const [filtros, setFiltros] = useState<Filtros>(Filtros_vazios)
  // A busca fica na URL: a busca do header leva para /cursos?busca=termo
  const [parametros, setParametros] = useSearchParams()
  const busca = parametros.get('busca') ?? ''

  const lista = useCursos(paraApi(filtros, busca))
  const areas = useAreas()
  const cidades = useCidadesComUniversidade(filtros.estado)
  const totalGeral = useTotalCursos()

  const resultados = lista.data?.pages.flatMap((pagina) => pagina.content) ?? []
  const filtrando = busca !== '' || JSON.stringify(filtros) !== JSON.stringify(Filtros_vazios)

  return {
    filtros,
    busca,
    filtrando,
    resultados,
    totalResultados: lista.data?.pages[0]?.totalElements ?? 0,
    totalCursos: totalGeral.data ?? 0,
    areas: areas.data ?? [],
    cidades: cidades.data ?? [],
    carregando: lista.isPending,
    erro: lista.isError && !lista.data,
    mensagemErro: lista.error?.message,
    tentando: lista.isFetching,
    tentarDeNovo: () => void lista.refetch(),
    atualizando: lista.isPlaceholderData,
    temMais: lista.hasNextPage,
    carregandoMais: lista.isFetchingNextPage,
    erroCarregarMais: lista.isFetchNextPageError,
    carregarMais: () => void lista.fetchNextPage(),
    buscar: (termo: string) =>
      setParametros(termo ? { busca: termo } : {}, { replace: true }),
    atualizar: (parcial: Partial<Filtros>) => setFiltros((atual) => ({ ...atual, ...parcial })),
    limpar: () => setFiltros(Filtros_vazios),
  }
}
