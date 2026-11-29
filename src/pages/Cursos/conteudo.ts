import type { Opcao } from '../../components/ui/Filtros'
import type { GrauAcademico, Modalidade, OrdemCursos } from '../../features/cursos'
import { ESTADOS_BR, type UF } from '../../lib/utils'

// A API filtra por um valor de cada vez; "todas"/"todos" quer dizer sem filtro
export type Filtros = {
  area: string
  estado: UF | ''
  cidade: string
  modalidade: Modalidade | 'todas'
  grau: GrauAcademico | 'todos'
  duracao: 'todas' | '8' | '10' | '12'
  notaCorte: 'qualquer' | '650' | '700' | '750'
}

export const Filtros_vazios: Filtros = {
  area: '',
  estado: '',
  cidade: '',
  modalidade: 'todas',
  grau: 'todos',
  duracao: 'todas',
  notaCorte: 'qualquer',
}

export const Opcoes_estado: Opcao<UF>[] = Object.entries(ESTADOS_BR).map(([valor, rotulo]) => ({
  valor: valor as UF,
  rotulo,
}))

export const Opcoes_modalidade: Opcao<Filtros['modalidade']>[] = [
  { valor: 'todas', rotulo: 'Todas' },
  { valor: 'presencial', rotulo: 'Presencial' },
  { valor: 'semipresencial', rotulo: 'Semipresencial' },
  { valor: 'ead', rotulo: 'EaD' },
]

export const Opcoes_grau: Opcao<Filtros['grau']>[] = [
  { valor: 'todos', rotulo: 'Todos' },
  { valor: 'bacharelado', rotulo: 'Bacharelado' },
  { valor: 'licenciatura', rotulo: 'Licenciatura' },
  { valor: 'tecnologo', rotulo: 'Tecnólogo' },
]

export const Opcoes_duracao: Opcao<Filtros['duracao']>[] = [
  { valor: 'todas', rotulo: 'Todas' },
  { valor: '8', rotulo: 'Até 8 semestres' },
  { valor: '10', rotulo: 'Até 10' },
  { valor: '12', rotulo: 'Até 12' },
]

// Relevância = oferecidos em mais universidades primeiro, como os destaques da Home
export const Opcoes_ordem: Opcao<OrdemCursos>[] = [
  { valor: 'relevancia', rotulo: 'Relevância' },
  { valor: 'nota-corte-desc', rotulo: 'Maior nota de corte' },
  { valor: 'nota-corte-asc', rotulo: 'Menor nota de corte' },
  { valor: 'nome', rotulo: 'Nome (A–Z)' },
  { valor: 'nome-desc', rotulo: 'Nome (Z–A)' },
  { valor: 'duracao', rotulo: 'Menor duração' },
]

export const Opcoes_nota_corte: Opcao<Filtros['notaCorte']>[] = [
  { valor: 'qualquer', rotulo: 'Qualquer' },
  { valor: '650', rotulo: 'Até 650' },
  { valor: '700', rotulo: 'Até 700' },
  { valor: '750', rotulo: 'Até 750' },
]
