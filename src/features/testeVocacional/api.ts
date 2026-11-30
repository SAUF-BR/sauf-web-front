import { apiClient } from '../../lib/api/client'
import { endpoints } from '../../lib/api/endpoints'
import { ErroApi } from '../../lib/api/erros'
import type { Pergunta, ProgressoTeste, ResultadoTeste } from './types'

export async function getQuestionario(): Promise<Pergunta[]> {
  const { data } = await apiClient.get<Pergunta[]>(endpoints.testeVocacional.perguntas)
  return data
}

export async function getProgressoTeste(): Promise<ProgressoTeste> {
  const { data } = await apiClient.get<ProgressoTeste>(endpoints.testeVocacional.progresso)
  return data
}

export type SalvarRespostaParams = {
  perguntaId: string
  alternativaId: string | null
}

export async function salvarResposta({
  perguntaId,
  alternativaId,
}: SalvarRespostaParams): Promise<ProgressoTeste> {
  const { data } = await apiClient.put<ProgressoTeste>(
    endpoints.testeVocacional.resposta(perguntaId),
    { alternativaId },
  )
  return data
}

export async function getResultadoTeste(): Promise<ResultadoTeste | null> {
  try {
    const { data } = await apiClient.get<ResultadoTeste>(endpoints.testeVocacional.resultado)
    return data
  } catch (erro) {
    // Sem resultado ainda (usuário não finalizou) é um estado esperado da tela, não um erro
    if (erro instanceof ErroApi && erro.status === 404) return null
    throw erro
  }
}

export async function finalizarTeste(): Promise<ResultadoTeste> {
  const { data } = await apiClient.post<ResultadoTeste>(endpoints.testeVocacional.resultado)
  return data
}

export async function refazerTeste(): Promise<void> {
  await apiClient.delete(endpoints.testeVocacional.progresso)
}
