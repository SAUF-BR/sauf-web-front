
import { useQuery } from '@tanstack/react-query'
import {
  getAreas,
  getCurso,
  getCursosListagem,
  getCursosPorArea,
  getCursosRecomendados,
  getTotalCursos,
} from './api'
import type { FiltrosCursosParams } from './api'
export const cursosKeys = {
  all: ['cursos'] as const,
  listagem: () => [...cursosKeys.all, 'listagem'] as const,
  recomendados: () => [...cursosKeys.all, 'recomendados'] as const,
  total: () => [...cursosKeys.all, 'total'] as const,
  porArea: (area: string) => [...cursosKeys.all, 'area', area] as const,
}

export function useCursosListagem(
  page: number = 0,
  filtros: FiltrosCursosParams = {},
) {
  return useQuery({
    queryKey: [...cursosKeys.all, 'listagem', page, filtros],
    queryFn: () => getCursosListagem(page, filtros),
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
    queryFn: () => getCursosPorArea(area ?? ''),
    enabled: !!area,
  })
}

export function useCurso(cursoId: string | undefined) {
  return useQuery({
    queryKey: [...cursosKeys.all, 'detalhe', cursoId],
    queryFn: () => getCurso(cursoId ?? ''),
    enabled: !!cursoId,
    staleTime: 5 * 60 * 1000,
  })
}

export function useAreas() {
  return useQuery({
    queryKey: [...cursosKeys.all, 'areas'],
    queryFn: getAreas,
  })
}
