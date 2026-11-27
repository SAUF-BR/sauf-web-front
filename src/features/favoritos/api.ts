
import { apiClient } from '../../lib/api/client'
import { endpoints } from '../../lib/api/endpoints'
import type { UniversidadeFavoritaApi } from './types'

export async function getCursosFavoritosIds(): Promise<string[]> {
  const { data } = await apiClient.get<string[]>(
    endpoints.favoritos.cursosIds,
  )

  return data
}

export async function alternarCursoFavorito(
  ofertaId: string,
  favoritar: boolean,
): Promise<void> {
  const url = endpoints.favoritos.curso(ofertaId)

  if (favoritar) {
    await apiClient.post(url)
  } else {
    await apiClient.delete(url)
  }
}

export async function getUniversidadesFavoritas(): Promise<UniversidadeFavoritaApi[]> {
  const { data } = await apiClient.get<UniversidadeFavoritaApi[]>(
    endpoints.favoritos.universidades,
  )

  return data
}

export async function getUniversidadesFavoritasIds(): Promise<string[]> {
  const { data } = await apiClient.get<string[]>(
    endpoints.favoritos.universidadesIds,
  )

  return data
}

export async function alternarUniversidadeFavorita(
  universidadeId: string,
  favoritar: boolean,
): Promise<void> {
  const url = endpoints.favoritos.universidade(universidadeId)

  if (favoritar) {
    await apiClient.post(url)
  } else {
    await apiClient.delete(url)
  }
}
