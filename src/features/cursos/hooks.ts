
import { useQuery } from '@tanstack/react-query'

import {
  getAreas,
  getCursosListagem,
  getCursosPorArea,
  getCursosRecomendados,
  getTotalCursos,
  getOfertasListagem,
  getOfertaDetalhe,
  getCursosRelacionadosPorNome,
} from './api'

import {
  cursosListagemMock,
  cursosRecomendadosMock,
} from './mocks'

import type { FiltrosCursosParams } from './api'

export const cursosKeys = {
  all: ['cursos'] as const,

  listagem: () => [...cursosKeys.all, 'listagem'] as const,

  ofertas: (page: number, filtros: FiltrosCursosParams) =>
    [...cursosKeys.all, 'ofertas', page, filtros] as const,

  oferta: (id: string) =>
    [...cursosKeys.all, 'oferta', id] as const,

  recomendados: () => [...cursosKeys.all, 'recomendados'] as const,

  total: () => [...cursosKeys.all, 'total'] as const,

  porArea: (area: string) =>
    [...cursosKeys.all, 'area', area] as const,

  relacionados: (nomeCurso: string) =>
    [...cursosKeys.all, 'relacionados', nomeCurso] as const,
}

export function useCursosListagem(
  page: number = 0,
  filtros: FiltrosCursosParams = {},
) {
  return useQuery({
    queryKey: [...cursosKeys.listagem(), page, filtros],
    queryFn: () => getCursosListagem(page, filtros),
  })
}

export function useOfertasListagem(
  page: number = 0,
  filtros: FiltrosCursosParams = {},
) {
  return useQuery({
    queryKey: cursosKeys.ofertas(page, filtros),
    queryFn: () => getOfertasListagem(page, filtros),
  })
}

export function useOferta(ofertaId: string | undefined) {
  return useQuery({
    queryKey: cursosKeys.oferta(ofertaId ?? ''),
    queryFn: () => getOfertaDetalhe(ofertaId!),
    enabled: !!ofertaId,
  })
}

export function useCursosRecomendados() {
  return useQuery({
    queryKey: cursosKeys.recomendados(),
    queryFn: getCursosRecomendados,
  })
}

export function useTotalCursos() {
  return useQuery({
    queryKey: cursosKeys.total(),
    queryFn: getTotalCursos,
  })
}

export function useCursosPorArea(area: string | undefined) {
  return useQuery({
    queryKey: cursosKeys.porArea(area ?? ''),
    queryFn: () => getCursosPorArea(area!),
    enabled: !!area,
  })
}

export function useCursosRelacionados(nomeCurso: string | undefined) {
  return useQuery({
    queryKey: cursosKeys.relacionados(nomeCurso ?? ''),
    queryFn: () => getCursosRelacionadosPorNome(nomeCurso!),
    enabled: !!nomeCurso,
  })
}

export function useCurso(cursoId: string | undefined) {
  return useQuery({
    queryKey: [...cursosKeys.all, 'detalhe', cursoId],
    queryFn: () => {
      const cursos = [...cursosListagemMock, ...cursosRecomendadosMock]

      const curso = cursos.find((item) => item.id === cursoId)

      if (!curso) {
        throw new Error('Curso não encontrado')
      }

      return curso
    },
    enabled: !!cursoId,
  })
}

export function useAreas() {
  return useQuery({
    queryKey: [...cursosKeys.all, 'areas'],
    queryFn: getAreas,
  })
}
