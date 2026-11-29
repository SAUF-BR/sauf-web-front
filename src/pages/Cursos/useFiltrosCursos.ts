import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import {
  Ordem_padrao_cursos,
  useAreas,
  useCursos,
  useTotalCursos,
  type FiltrosCursosParams,
  type OrdemCursos,
} from '../../features/cursos'
import { useCidadesComUniversidade } from '../../features/universidades'
import { Filtros_vazios, Opcoes_ordem, type Filtros } from './conteudo'

// Valor da URL que não é uma ordenação conhecida volta para a padrão (sem erro 400 na tela)
function lerOrdem(valor: string | null): OrdemCursos {
  return Opcoes_ordem.find((opcao) => opcao.valor === valor)?.valor ?? Ordem_padrao_cursos
}

function paraApi(filtros: Filtros, busca: string, ordem: OrdemCursos): FiltrosCursosParams {
  return {
    busca,
    ordem,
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
  // Busca e ordenação ficam na URL: a busca do header leva para /cursos?busca=termo
  const [parametros, setParametros] = useSearchParams()
  const busca = parametros.get('busca') ?? ''
  const ordem = lerOrdem(parametros.get('ordem'))

  const lista = useCursos(paraApi(filtros, busca, ordem))
  const areas = useAreas()
  const cidades = useCidadesComUniversidade(filtros.estado)
  const totalGeral = useTotalCursos()

  function trocarParametro(nome: 'busca' | 'ordem', valor: string) {
    setParametros(
      (atuais) => {
        const novos = new URLSearchParams(atuais)
        if (valor) novos.set(nome, valor)
        else novos.delete(nome)
        return novos
      },
      { replace: true },
    )
  }

  const resultados = lista.data?.pages.flatMap((pagina) => pagina.content) ?? []
  const filtrando = busca !== '' || JSON.stringify(filtros) !== JSON.stringify(Filtros_vazios)

  return {
    filtros,
    busca,
    ordem,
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
    buscar: (termo: string) => trocarParametro('busca', termo),
    ordenar: (nova: OrdemCursos) =>
      trocarParametro('ordem', nova === Ordem_padrao_cursos ? '' : nova),
    atualizar: (parcial: Partial<Filtros>) => setFiltros((atual) => ({ ...atual, ...parcial })),
    limpar: () => setFiltros(Filtros_vazios),
  }
}
