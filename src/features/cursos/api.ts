
import { apiClient } from '../../lib/api/client'
import { endpoints } from '../../lib/api/endpoints'
import type { Curso, CursosPorArea, Oferta } from './types'

export interface CursoApi {
  id: string
  nome: string
  area: {
    id: string
    nome: string
  } | null
  imagemUrl: string | null
  totalUniversidades: number
  modalidades: string[]
  graus: string[]
  duracaoSemestresMin: number | null
  duracaoSemestresMax: number | null
  notaCorteSisuMedia: number | null
  notaCorteSisuAno: number | null
}

export interface Pagina<T> {
  content: T[]
  page: number
  size: number
  totalElements: number
  totalPages: number
}

export interface FiltrosCursosParams {
  busca?: string
  area?: string
  modalidade?: string
  grau?: string
  duracaoSemestres?: number
  notaCorteMax?: number
  uf?: string
  cidade?: string
}

export interface OfertaApi {
  id: string
  curso: {
    id: string
    nome: string
  }
  universidade: {
    id: string
    nome: string
    sigla: string
    tipo: string
  }
  nomeNoSite: string
  opcoes: {
    grau: string
    turno: string | null
  }[]
  modalidade: string | null
  turno: string | null
  sobre: string | null
  mercadoTrabalho: string | null
  duracaoTexto: string | null
  duracaoSemestres: number | null
  uf: string | null
  cidade: string | null
  vagas: number | null
  gratuito: boolean | null
  urlOrigem: string | null
  notaCorteSisu: number | null
  notaCorteSisuTurno: string | null
  notaCorteSisuAno: number | null
  mensalidade: number | null
  coletadaEm: string
}

function mapearCursoApi(item: CursoApi): Curso {
  return {
    id: item.id,
    nome: item.nome,
    area: item.area?.nome ?? 'Não informada',
    graus: item.graus as Curso['graus'],
    modalidades: item.modalidades as Curso['modalidades'],
    duracaoSemestresMin: item.duracaoSemestresMin,
    duracaoSemestresMax: item.duracaoSemestresMax,
    imagemUrl: item.imagemUrl,
    notaCorteSisu: item.notaCorteSisuMedia,
    totalUniversidades: item.totalUniversidades,
  }
}

export async function getCursosListagem(
  page: number = 0,
  filtros: FiltrosCursosParams = {},
): Promise<Pagina<Curso>> {
  const { data } = await apiClient.get<Pagina<CursoApi>>(
    endpoints.cursos.list,
    {
      params: {
        page,
        size: 9,
        ...filtros,
      },
    },
  )

  return {
    ...data,
    content: data.content.map(mapearCursoApi),
  }
}

export async function getOfertasListagem(
  page: number = 0,
  filtros: FiltrosCursosParams = {},
): Promise<Pagina<Oferta>> {
  const { data } = await apiClient.get<Pagina<OfertaApi>>(
    endpoints.ofertas.list,
    {
      params: {
        page,
        size: 9,
        ...filtros,
      },
    },
  )

  return {
    ...data,
    content: data.content.map((item) => ({
      ...item,
      modalidade: item.modalidade as Oferta['modalidade'],
      opcoes: item.opcoes.map((opcao) => ({
        ...opcao,
        grau: opcao.grau as Oferta['opcoes'][number]['grau'],
      })),
    })),
  }
}

export async function getOfertaDetalhe(
  ofertaId: string,
): Promise<Oferta> {
  const { data } = await apiClient.get<OfertaApi>(
    endpoints.ofertas.detalhe(ofertaId),
  )

  return {
    ...data,
    modalidade: data.modalidade as Oferta['modalidade'],
    opcoes: data.opcoes.map((opcao) => ({
      ...opcao,
      grau: opcao.grau as Oferta['opcoes'][number]['grau'],
    })),
  }
}

export async function getCursosRecomendados(): Promise<Curso[]> {
  throw new Error('Integração de cursos recomendados ainda não implementada.')
}

export async function getTotalCursos(): Promise<number> {
  const { data } = await apiClient.get<Pagina<CursoApi>>(
    endpoints.cursos.list,
    { params: { page: 0, size: 1 } },
  )

  return data.totalElements
}

export async function getCursosPorArea(
  area: string,
): Promise<CursosPorArea> {
  const { data } = await apiClient.get<Pagina<CursoApi>>(
    endpoints.cursos.list,
    {
      params: {
        area,
        page: 0,
        size: 100,
      },
    },
  )

  return {
    cursos: data.content.map(mapearCursoApi),
    total: data.totalElements,
  }
}

export async function getCursosRelacionadosPorNome(
  nomeCurso: string,
): Promise<{ cursoAtual: Curso; cursos: Curso[] }> {
  const tamanhoPagina = 100

  const primeiraResposta = await apiClient.get<Pagina<CursoApi>>(
    endpoints.cursos.list,
    {
      params: {
        page: 0,
        size: tamanhoPagina,
      },
    },
  )

  const todosCursos = [...primeiraResposta.data.content]

  for (
    let pagina = 1;
    pagina < primeiraResposta.data.totalPages;
    pagina++
  ) {
    const { data } = await apiClient.get<Pagina<CursoApi>>(
      endpoints.cursos.list,
      {
        params: {
          page: pagina,
          size: tamanhoPagina,
        },
      },
    )

    todosCursos.push(...data.content)
  }

  const normalizar = (valor: string) =>
    valor
      .trim()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()

  const cursoEncontrado = todosCursos.find(
    (item) => normalizar(item.nome) === normalizar(nomeCurso),
  )

  if (!cursoEncontrado) {
    throw new Error(`Curso não encontrado na listagem: ${nomeCurso}`)
  }

  if (!cursoEncontrado.area?.id) {
    return {
      cursoAtual: mapearCursoApi(cursoEncontrado),
      cursos: [],
    }
  }

  const resultadoArea = await getCursosPorArea(cursoEncontrado.area.id)

  return {
    cursoAtual: mapearCursoApi(cursoEncontrado),
    cursos: resultadoArea.cursos.filter(
      (item) => item.id !== cursoEncontrado.id,
    ),
  }
}

export interface AreaApi {
  id: string
  codigoCine: string
  nome: string
  totalCursos: number
}

export async function getAreas(): Promise<AreaApi[]> {
  const { data } = await apiClient.get<AreaApi[]>('/areas')
  return data
}
