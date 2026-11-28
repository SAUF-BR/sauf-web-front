import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { EstadoConsulta } from '../../components/ui/EstadoConsulta/EstadoConsulta'
import { listarPreferencias, useUsuarioAtual } from '../../features/auth'
import { useProximosPrazos } from '../../features/calendario'
import { CursoCard, useCursosRecomendados, useTotalCursos } from '../../features/cursos'
import {
  BotaoFavorito,
  useAlternarCursoFavorito,
  useCursosFavoritosIds,
} from '../../features/favoritos'
import { UniversidadeCard, useUniversidadesEmDestaque } from '../../features/universidades'
import { obterPrimeiroNome } from '../../lib/utils'
import { ROTAS } from '../../routes/paths'
import { AtalhosRapidos } from './components/AtalhosRapidos/AtalhosRapidos'
import { CabecalhoSecao } from './components/CabecalhoSecao/CabecalhoSecao'
import { HeroBusca } from './components/HeroBusca/HeroBusca'
import { PainelPrazos } from './components/PainelPrazos/PainelPrazos'
import { BUSCAS_POPULARES, montarAtalhos } from './conteudo'
import styles from './index.module.scss'

export default function Home() {
  const { data: usuario } = useUsuarioAtual()
  const consultaPrazos = useProximosPrazos()
  const { data: totalCursos } = useTotalCursos()
  const consultaCursos = useCursosRecomendados()
  const { data: favoritosIds } = useCursosFavoritosIds({ enabled: !!usuario })
  const alternarFavorito = useAlternarCursoFavorito()
  const consultaUniversidades = useUniversidadesEmDestaque()
  const universidades = consultaUniversidades.data

  const preferencias = usuario ? listarPreferencias(usuario.preferencias) : []

  return (
    <main>
      <section className={styles.hero} aria-label="Busca">
        <div className={styles.heroConteudo}>
          <HeroBusca
            primeiroNome={usuario ? obterPrimeiroNome(usuario.nome) : undefined}
            buscasPopulares={BUSCAS_POPULARES}
          />
          <PainelPrazos
            prazos={consultaPrazos.data}
            carregando={consultaPrazos.isPending}
            erro={consultaPrazos.isError && !consultaPrazos.data}
            tentando={consultaPrazos.isFetching}
            onTentarDeNovo={() => void consultaPrazos.refetch()}
          />
        </div>
      </section>

      <div className={styles.conteudo}>
        <AtalhosRapidos atalhos={montarAtalhos({ totalCursos })} />

        <section aria-labelledby="secao-cursos">
          <CabecalhoSecao
            id="secao-cursos"
            titulo={usuario ? 'Continue de onde parou' : 'Cursos em destaque'}
            subtitulo={
              preferencias.length > 0 &&
              `Baseado nas suas preferências: ${preferencias.join(' · ')}`
            }
            acao={
              usuario && (
                <Link to={ROTAS.perfil} className={styles.linkSecao}>
                  Editar preferências
                </Link>
              )
            }
          />

          <EstadoConsulta
            consultas={[consultaCursos]}
            mensagemCarregando="Carregando cursos…"
            tituloErro="Não foi possível carregar os cursos"
            compacto
          >
            {([cursosRecomendados]) => (
              <ul className={styles.gradeCursos}>
                {cursosRecomendados.map((curso) => {
                  const favorito = favoritosIds?.has(curso.id) ?? false

                  return (
                    <li key={curso.id}>
                      <CursoCard
                        curso={curso}
                        acao={
                          usuario && (
                            <BotaoFavorito
                              ativo={favorito}
                              nomeItem={curso.nome}
                              disabled={alternarFavorito.isPending}
                              onAlternar={() =>
                                alternarFavorito.mutate({ cursoId: curso.id, favoritar: !favorito })
                              }
                            />
                          )
                        }
                      />
                    </li>
                  )
                })}
              </ul>
            )}
          </EstadoConsulta>
        </section>

        <section aria-labelledby="secao-universidades">
          <CabecalhoSecao
            id="secao-universidades"
            titulo="Instituições em destaque"
            acao={
              universidades && (
                <Link to={ROTAS.universidades} className={styles.linkSecao}>
                  Ver as {universidades.totalElements} <ArrowRight size="1em" />
                </Link>
              )
            }
          />

          <EstadoConsulta
            consultas={[consultaUniversidades]}
            mensagemCarregando="Carregando instituições…"
            tituloErro="Não foi possível carregar as instituições"
            compacto
          >
            {([destaques]) => (
              <ul className={styles.gradeUniversidades}>
                {destaques.content.map((universidade) => (
                  <li key={universidade.id}>
                    <UniversidadeCard universidade={universidade} />
                  </li>
                ))}
              </ul>
            )}
          </EstadoConsulta>
        </section>
      </div>
    </main>
  )
}
