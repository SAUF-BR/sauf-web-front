export type GrauAcademico = 'bacharelado' | 'licenciatura' | 'tecnologo'
export type Modalidade = 'presencial' | 'semipresencial' | 'ead'

export interface DetalhesCurso {
  descricao: string
  areasAtuacao: string[]
}

export interface Curso {
  id: string
  nome: string
  area: string
  graus: GrauAcademico[]
  modalidades: Modalidade[]
  duracaoSemestresMin: number | null
  duracaoSemestresMax: number | null
  imagemUrl: string | null
  notaCorteSisu: number | null
  totalUniversidades: number
  detalhes?: DetalhesCurso
}

export interface CursosPorArea {
  cursos: Curso[]
  total: number
}

export interface UniversidadeOferta {
  id: string
  nome: string
  sigla: string
  tipo: string
}

export interface OpcaoOferta {
  grau: GrauAcademico
  turno: string | null
}

export interface Oferta {
  id: string
  curso: {
    id: string
    nome: string
  }
  universidade: UniversidadeOferta
  nomeNoSite: string
  opcoes: OpcaoOferta[]
  modalidade: Modalidade | null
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
