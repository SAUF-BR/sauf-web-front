import {
  BuscaListagem,
  CabecalhoListagem,
  EsqueletoGrade,
  GradeResultados,
  Listagem,
  ResultadoVazio,
  RodapeResultados,
  TotalDestaque,
} from '../../components/layout/Listagem'
import { EstadoErro } from '../../components/ui/EstadoErro/EstadoErro'
import { formatarInteiro } from '../../lib/utils'
import { CardCursoGrid } from './components/CardCursoGrid/CardCursoGrid'
import { FiltrosCursos } from './components/FiltrosCursos/FiltrosCursos'
import { OrdenarCursos } from './components/OrdenarCursos/OrdenarCursos'
import { useFiltrosCursos } from './useFiltrosCursos'

export default function Cursos() {
  const listagem = useFiltrosCursos()

  function renderizarResultados() {
    if (listagem.carregando) {
      return <EsqueletoGrade rotulo="Carregando cursos…" />
    }

    if (listagem.erro) {
      return (
        <EstadoErro
          titulo="Não foi possível carregar os cursos"
          descricao={listagem.mensagemErro}
          onTentarDeNovo={listagem.tentarDeNovo}
          tentando={listagem.tentando}
        />
      )
    }

    if (listagem.resultados.length === 0) {
      return (
        <ResultadoVazio>
          Nenhum curso encontrado. Tente outro nome ou remova alguns filtros.
        </ResultadoVazio>
      )
    }

    return (
      <>
        <GradeResultados atualizando={listagem.atualizando}>
          {listagem.resultados.map((curso) => (
            <li key={curso.id}>
              <CardCursoGrid curso={curso} />
            </li>
          ))}
        </GradeResultados>

        <RodapeResultados
          mostrando={listagem.resultados.length}
          total={listagem.totalResultados}
          temMais={listagem.temMais}
          carregandoMais={listagem.carregandoMais}
          erroCarregarMais={listagem.erroCarregarMais}
          mensagemErroCarregarMais="Não foi possível carregar mais cursos."
          desabilitado={listagem.atualizando}
          onCarregarMais={listagem.carregarMais}
        />
      </>
    )
  }

  return (
    <Listagem
      rotuloBusca="Busca de cursos"
      rotuloResultados="Cursos encontrados"
      cabecalho={
        <CabecalhoListagem
          titulo="Cursos"
          contador={
            <>
              <TotalDestaque>{formatarInteiro(listagem.totalCursos)} cursos</TotalDestaque>
              {listagem.filtrando && !listagem.carregando && (
                <>
                  {' · '}
                  {formatarInteiro(listagem.totalResultados)} com a busca e os filtros
                </>
              )}
            </>
          }
        />
      }
      busca={
        <BuscaListagem
          key={listagem.busca}
          placeholder="Busque por nome do curso"
          rotulo="Buscar curso por nome"
          valorInicial={listagem.busca}
          onBuscar={listagem.buscar}
        />
      }
      filtros={
        <FiltrosCursos
          filtros={listagem.filtros}
          areas={listagem.areas}
          cidades={listagem.cidades}
          universidade={listagem.universidade}
          universidades={listagem.universidades}
          onFiltrarUniversidade={listagem.filtrarUniversidade}
          onAtualizar={listagem.atualizar}
          onLimpar={listagem.limpar}
        />
      }
    >
      <OrdenarCursos ordem={listagem.ordem} onOrdenar={listagem.ordenar} />
      {renderizarResultados()}
    </Listagem>
  )
}
