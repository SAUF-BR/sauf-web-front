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
import { useCidadesComUniversidade, useTodasUniversidades } from '../../features/universidades'
import { Filtros_vazios, Opcoes_ordem, type Filtros } from './conteudo'

// Valor da URL que não é uma ordenação conhecida volta para a padrão (sem erro 400 na tela)
function lerOrdem(valor: string | null): OrdemCursos {
  return Opcoes_ordem.find((opcao) => opcao.valor === valor)?.valor ?? Ordem_padrao_cursos
}

// Só um id (UUID) vai para a API; outro texto na URL é ignorado em vez de virar erro 400
const Formato_id = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

function lerUniversidade(valor: string | null) {
  return valor && Formato_id.test(valor) ? valor : ''
}

function paraApi(
  filtros: Filtros,
  busca: string,
  ordem: OrdemCursos,
  universidade: string,
): FiltrosCursosParams {
  return {
    busca,
    ordem,
    universidade: universidade || undefined,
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
  // Busca, ordenação e universidade ficam na URL: a busca do header leva para /cursos?busca=termo
  // e o "Ver os X cursos" da universidade leva para /cursos?universidade=id
  const [parametros, setParametros] = useSearchParams()
  const busca = parametros.get('busca') ?? ''
  const ordem = lerOrdem(parametros.get('ordem'))
  const universidade = lerUniversidade(parametros.get('universidade'))

  const lista = useCursos(paraApi(filtros, busca, ordem, universidade))
  const universidades = useTodasUniversidades()
  const areas = useAreas()
  const cidades = useCidadesComUniversidade(filtros.estado)
  const totalGeral = useTotalCursos()

  function trocarParametro(nome: 'busca' | 'ordem' | 'universidade', valor: string) {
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
  const filtrando =
    busca !== '' || universidade !== '' || JSON.stringify(filtros) !== JSON.stringify(Filtros_vazios)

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
    universidade,
    universidades: {
      lista: universidades.data ?? [],
      carregando: universidades.isPending,
      erro: universidades.isError ? universidades.error.message : null,
      tentarDeNovo: () => void universidades.refetch(),
    },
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
    filtrarUniversidade: (id: string) => trocarParametro('universidade', id),
    atualizar: (parcial: Partial<Filtros>) => setFiltros((atual) => ({ ...atual, ...parcial })),
    limpar: () => {
      setFiltros(Filtros_vazios)
      trocarParametro('universidade', '')
    },
  }
}
