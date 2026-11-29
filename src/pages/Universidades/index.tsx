import {
  BuscaListagem,
  CabecalhoListagem,
  GradeResultados,
  Listagem,
  ResultadoVazio,
  RodapeResultados,
  TotalDestaque,
} from '../../components/layout/Listagem'
import { AvisoErro } from '../../components/ui/AvisoErro/AvisoErro'
import { Carregando } from '../../components/ui/Carregando/Carregando'
import { EstadoErro } from '../../components/ui/EstadoErro/EstadoErro'
import { useFavoritarUniversidade } from '../../features/favoritos'
import { formatarInteiro } from '../../lib/utils'
import { CardUniversidadeGrid } from './components/CardUniversidadeGrid/CardUniversidadeGrid'
import { FiltrosLaterais } from './components/FiltrosLaterais/FiltrosLaterais'
import { useFiltrosUniversidades } from './useFiltrosUniversidades'
import styles from './index.module.scss'

export default function Universidades() {
  const listagem = useFiltrosUniversidades()

  const favoritos = useFavoritarUniversidade()

  function renderizarResultados() {
    if (listagem.carregando) {
      return <Carregando mensagem="Carregando universidades…" />
    }

    if (listagem.erro) {
      return (
        <EstadoErro
          titulo="Não foi possível carregar as universidades"
          descricao={listagem.mensagemErro}
          onTentarDeNovo={listagem.tentarDeNovo}
          tentando={listagem.tentando}
        />
      )
    }

    if (listagem.resultados.length === 0) {
      return (
        <ResultadoVazio>
          Nenhuma universidade encontrada. Tente outro nome ou remova alguns filtros.
        </ResultadoVazio>
      )
    }

    return (
      <>
        {favoritos.erro && (
          <AvisoErro className={styles.avisoFavorito}>
            Não foi possível atualizar seus favoritos. {favoritos.erro}
          </AvisoErro>
        )}

        <GradeResultados atualizando={listagem.atualizando}>
          {listagem.resultados.map((universidade) => (
            <li key={universidade.id}>
              <CardUniversidadeGrid
                universidade={universidade}
                favorito={favoritos.ehFavorita(universidade.id)}
                onAlternarFavorito={() => favoritos.alternarFavorita(universidade.id)}
              />
            </li>
          ))}
        </GradeResultados>

        <RodapeResultados
          mostrando={listagem.resultados.length}
          total={listagem.totalResultados}
          temMais={listagem.temMais}
          carregandoMais={listagem.carregandoMais}
          erroCarregarMais={listagem.erroCarregarMais}
          mensagemErroCarregarMais="Não foi possível carregar mais universidades."
          desabilitado={listagem.atualizando}
          onCarregarMais={listagem.carregarMais}
        />
      </>
    )
  }

  return (
    <Listagem
      rotuloBusca="Busca de universidades"
      rotuloResultados="Universidades encontradas"
      cabecalho={
        <CabecalhoListagem
          titulo="Universidades"
          contador={
            <>
              <TotalDestaque>{formatarInteiro(listagem.totalInstituicoes)} instituições</TotalDestaque>
              {listagem.totalNoEstado && (
                <>
                  {' · '}
                  {formatarInteiro(listagem.totalNoEstado.quantidade)} {listagem.totalNoEstado.local}
                </>
              )}
            </>
          }
        />
      }
      busca={
        <BuscaListagem
          placeholder="Busque por nome da universidade"
          rotulo="Buscar universidade por nome"
          onBuscar={listagem.buscar}
        />
      }
      filtros={
        <FiltrosLaterais
          filtros={listagem.filtros}
          cidades={listagem.cidades}
          contagens={listagem.contagens}
          onAtualizar={listagem.atualizar}
          onAlternarCategoria={listagem.alternarCategoria}
          onAlternarModalidade={listagem.alternarModalidade}
          onLimpar={listagem.limpar}
        />
      }
    >
      {renderizarResultados()}
    </Listagem>
  )
}
