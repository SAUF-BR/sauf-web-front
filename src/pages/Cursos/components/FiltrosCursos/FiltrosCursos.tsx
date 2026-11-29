import {
  CampoSelect,
  CampoSelectBusca,
  GrupoBotoes,
  LinhaCampos,
  PainelFiltros,
  type ChipFiltro,
  type Opcao,
} from '../../../../components/ui/Filtros'
import type { Universidade } from '../../../../features/universidades'
import { ESTADOS_BR } from '../../../../lib/utils'
import {
  Filtros_vazios,
  Opcoes_duracao,
  Opcoes_estado,
  Opcoes_grau,
  Opcoes_modalidade,
  Opcoes_nota_corte,
  type Filtros,
} from '../../conteudo'

type FiltrosCursosProps = {
  filtros: Filtros
  areas: { id: string; nome: string }[]
  cidades: string[]
  universidade: string
  universidades: {
    lista: Universidade[]
    carregando: boolean
    erro: string | null
    tentarDeNovo: () => void
  }
  onFiltrarUniversidade: (id: string) => void
  onAtualizar: (parcial: Partial<Filtros>) => void
  onLimpar: () => void
}

function rotuloDe<T extends string>(opcoes: Opcao<T>[], valor: T) {
  return opcoes.find((opcao) => opcao.valor === valor)?.rotulo ?? valor
}

// "UEM · Universidade Estadual de Maringá"; a busca também acha pela sigla sozinha
function rotuloUniversidade({ nome, sigla }: Universidade) {
  return sigla ? `${sigla} · ${nome}` : nome
}

export function FiltrosCursos({
  filtros,
  areas,
  cidades,
  universidade,
  universidades,
  onFiltrarUniversidade,
  onAtualizar,
  onLimpar,
}: FiltrosCursosProps) {
  const opcoesArea = areas.map((area) => ({ valor: area.id, rotulo: area.nome }))
  const opcoesUniversidade = universidades.lista.map((item) => ({
    valor: item.id,
    rotulo: rotuloUniversidade(item),
    apelido: item.sigla,
  }))
  const chips: ChipFiltro[] = []

  if (universidade) {
    const escolhida = universidades.lista.find((item) => item.id === universidade)
    chips.push({
      id: 'universidade',
      rotulo: escolhida ? (escolhida.sigla ?? escolhida.nome) : 'Universidade',
      remover: () => onFiltrarUniversidade(''),
    })
  }

  if (filtros.area) {
    chips.push({
      id: 'area',
      rotulo: rotuloDe(opcoesArea, filtros.area),
      remover: () => onAtualizar({ area: '' }),
    })
  }

  if (filtros.estado) {
    chips.push({
      id: 'estado',
      rotulo: ESTADOS_BR[filtros.estado],
      remover: () => onAtualizar({ estado: '', cidade: '' }),
    })
  }

  if (filtros.cidade) {
    chips.push({ id: 'cidade', rotulo: filtros.cidade, remover: () => onAtualizar({ cidade: '' }) })
  }

  if (filtros.modalidade !== Filtros_vazios.modalidade) {
    chips.push({
      id: 'modalidade',
      rotulo: rotuloDe(Opcoes_modalidade, filtros.modalidade),
      remover: () => onAtualizar({ modalidade: Filtros_vazios.modalidade }),
    })
  }

  if (filtros.grau !== Filtros_vazios.grau) {
    chips.push({
      id: 'grau',
      rotulo: rotuloDe(Opcoes_grau, filtros.grau),
      remover: () => onAtualizar({ grau: Filtros_vazios.grau }),
    })
  }

  if (filtros.duracao !== Filtros_vazios.duracao) {
    chips.push({
      id: 'duracao',
      rotulo: `Até ${filtros.duracao} semestres`,
      remover: () => onAtualizar({ duracao: Filtros_vazios.duracao }),
    })
  }

  if (filtros.notaCorte !== Filtros_vazios.notaCorte) {
    chips.push({
      id: 'notaCorte',
      rotulo: `Nota de corte até ${filtros.notaCorte}`,
      remover: () => onAtualizar({ notaCorte: Filtros_vazios.notaCorte }),
    })
  }

  return (
    <PainelFiltros chips={chips} onLimpar={onLimpar}>
      <CampoSelectBusca
        rotulo="Universidade"
        valor={universidade}
        opcoes={opcoesUniversidade}
        placeholder="Digite o nome ou a sigla"
        semResultados="Nenhuma universidade com esse nome"
        carregando={universidades.carregando}
        erro={universidades.erro && 'Não foi possível carregar as universidades.'}
        onTentarDeNovo={universidades.tentarDeNovo}
        onChange={onFiltrarUniversidade}
      />

      <CampoSelect
        rotulo="Área de estudo"
        valor={filtros.area}
        opcoes={opcoesArea}
        opcaoVazia="Todas as áreas"
        onChange={(area) => onAtualizar({ area })}
      />

      <LinhaCampos>
        <CampoSelect
          rotulo="Estado"
          valor={filtros.estado}
          opcoes={Opcoes_estado}
          opcaoVazia="Todos os estados"
          onChange={(estado) => onAtualizar({ estado, cidade: '' })}
        />
        <CampoSelect
          rotulo="Cidade"
          valor={filtros.cidade}
          opcoes={cidades.map((cidade) => ({ valor: cidade, rotulo: cidade }))}
          opcaoVazia="Todas as cidades"
          onChange={(cidade) => onAtualizar({ cidade })}
          disabled={!filtros.estado}
        />
      </LinhaCampos>

      <GrupoBotoes
        titulo="Modalidade"
        opcoes={Opcoes_modalidade}
        selecionado={filtros.modalidade}
        onSelecionar={(modalidade) => onAtualizar({ modalidade })}
      />

      <GrupoBotoes
        titulo="Grau"
        opcoes={Opcoes_grau}
        selecionado={filtros.grau}
        onSelecionar={(grau) => onAtualizar({ grau })}
      />

      <GrupoBotoes
        titulo="Duração"
        opcoes={Opcoes_duracao}
        selecionado={filtros.duracao}
        onSelecionar={(duracao) => onAtualizar({ duracao })}
      />

      <GrupoBotoes
        titulo="Nota de corte Sisu (média)"
        opcoes={Opcoes_nota_corte}
        selecionado={filtros.notaCorte}
        onSelecionar={(notaCorte) => onAtualizar({ notaCorte })}
      />
    </PainelFiltros>
  )
}
