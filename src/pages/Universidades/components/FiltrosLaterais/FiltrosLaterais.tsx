import {
  CampoSelect,
  GrupoBotoes,
  GrupoCheckbox,
  LinhaCampos,
  PainelFiltros,
  type ChipFiltro,
} from '../../../../components/ui/Filtros'
import type { Modalidade } from '../../../../features/cursos'
import type { ContagensUniversidades, TipoUniversidade } from '../../../../features/universidades'
import { ESTADOS_BR } from '../../../../lib/utils'
import {
  Opcoes_categoria,
  Opcoes_estado,
  Opcoes_modalidade,
  Opcoes_nota_mec,
  Rotulo_chip_nota_mec,
  type Filtros,
} from '../../conteudo'

type FiltrosLateraisProps = {
  filtros: Filtros
  cidades: string[]
  contagens: ContagensUniversidades | undefined
  onAtualizar: (parcial: Partial<Filtros>) => void
  onAlternarCategoria: (categoria: TipoUniversidade) => void
  onAlternarModalidade: (modalidade: Modalidade) => void
  onLimpar: () => void
}

export function FiltrosLaterais({
  filtros,
  cidades,
  contagens,
  onAtualizar,
  onAlternarCategoria,
  onAlternarModalidade,
  onLimpar,
}: FiltrosLateraisProps) {
  const chips: ChipFiltro[] = []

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

  Opcoes_categoria.filter((opcao) => filtros.categorias.includes(opcao.valor)).forEach((opcao) =>
    chips.push({
      id: opcao.valor,
      rotulo: opcao.rotulo,
      remover: () => onAlternarCategoria(opcao.valor),
    }),
  )

  const rotuloNotaMec = Rotulo_chip_nota_mec[filtros.notaMec]

  if (rotuloNotaMec) {
    chips.push({
      id: 'notaMec',
      rotulo: rotuloNotaMec,
      remover: () => onAtualizar({ notaMec: 'todas' }),
    })
  }

  Opcoes_modalidade.filter((opcao) => filtros.modalidades.includes(opcao.valor)).forEach((opcao) =>
    chips.push({
      id: opcao.valor,
      rotulo: opcao.rotulo,
      remover: () => onAlternarModalidade(opcao.valor),
    }),
  )

  return (
    <PainelFiltros chips={chips} onLimpar={onLimpar}>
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

      <GrupoCheckbox
        titulo="Categoria"
        opcoes={Opcoes_categoria}
        selecionados={filtros.categorias}
        contar={(tipo) => contagens?.tipo[tipo] ?? 0}
        onAlternar={onAlternarCategoria}
      />

      <GrupoBotoes
        titulo="Nota MEC"
        opcoes={Opcoes_nota_mec}
        selecionado={filtros.notaMec}
        onSelecionar={(notaMec) => onAtualizar({ notaMec })}
      />

      <GrupoCheckbox
        titulo="Modalidade ofertada"
        opcoes={Opcoes_modalidade}
        selecionados={filtros.modalidades}
        contar={(modalidade) => contagens?.modalidade[modalidade] ?? 0}
        onAlternar={onAlternarModalidade}
      />
    </PainelFiltros>
  )
}
