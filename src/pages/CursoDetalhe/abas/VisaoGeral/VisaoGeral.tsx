import { Link } from 'react-router-dom'
import { AvisoErro } from '../../../../components/ui/AvisoErro/AvisoErro'
import { AreaCarregando, Esqueleto, EsqueletoLista } from '../../../../components/ui/Esqueleto/Esqueleto'
import { EstadoConsulta } from '../../../../components/ui/EstadoConsulta/EstadoConsulta'
import { FonteOficial } from '../../../../components/ui/FonteOficial/FonteOficial'
import { useUsuarioAtual } from '../../../../features/auth'
import {
  calcularChance,
  escolherOfertaVisaoGeral,
  formatarDuracao,
  somarVagas,
  useOfertasCurso,
  type CorChance,
  type Curso,
  type OfertaCurso,
} from '../../../../features/cursos'
import { useFavoritarOferta } from '../../../../features/favoritos'
import { formatarInteiro, formatarNumero } from '../../../../lib/utils/formatadores'
import { ROTAS } from '../../../../routes/paths'
import { CardOferta } from '../../components/CardOferta/CardOferta'
import { TextoDoSite } from '../../components/TextoDoSite/TextoDoSite'
import styles from './VisaoGeral.module.scss'

interface VisaoGeralProps {
  curso: Curso
}

const Rotulo_chance: Record<CorChance, string> = {
  baixa: 'Baixa',
  media: 'Média',
  alta: 'Alta',
  indisponivel: 'Sem referência',
}

function descreverDiferenca(diferenca: number | null) {
  if (diferenca === null) return 'Não há nota de corte disponível para comparação.'
  if (diferenca > 0) return `Faltam ${diferenca} pontos para atingir a nota de corte de referência.`
  if (diferenca < 0) {
    return `Sua nota está ${Math.abs(diferenca)} pontos acima da nota de corte de referência.`
  }
  return 'Sua nota é igual à nota de corte de referência.'
}

// Chance pela nota do ENEM cadastrada no perfil; sem nota, convida a cadastrar
function CartaoChance({ notaCorte }: { notaCorte: number | null }) {
  const { data: usuario } = useUsuarioAtual()
  const notaAluno = usuario?.notaEnem ?? null

  if (notaAluno === null) {
    return (
      <aside className={styles.chanceCard} aria-labelledby="chance-titulo">
        <p id="chance-titulo" className={styles.chanceTitulo}>
          Sua chance estimada
        </p>
        <p className={styles.chanceDescricao}>
          {usuario
            ? 'Cadastre sua nota do ENEM no perfil para comparar com a nota de corte.'
            : 'Entre na sua conta e cadastre sua nota do ENEM para comparar com a nota de corte.'}
        </p>
        <Link to={usuario ? ROTAS.perfil : ROTAS.login} className={styles.chanceLink}>
          {usuario ? 'Cadastrar minha nota' : 'Entrar'}
        </Link>
      </aside>
    )
  }

  const { diferencaNota, percentualNota, corChance } = calcularChance(notaCorte, notaAluno)

  return (
    <aside className={styles.chanceCard} aria-labelledby="chance-titulo">
      <p id="chance-titulo" className={styles.chanceTitulo}>
        Sua chance estimada
      </p>

      <div className={styles.chanceResultado}>
        <strong>{Rotulo_chance[corChance]}</strong>
        <span>com nota {formatarNumero(notaAluno)}</span>
      </div>

      <div
        className={styles.chanceBarra}
        role="progressbar"
        aria-label="Sua nota em relação à nota de corte"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(percentualNota ?? 0)}
      >
        <div
          className={`${styles.chanceProgresso} ${styles[corChance]}`}
          style={{ width: `${percentualNota ?? 0}%` }}
        />
      </div>

      <p className={styles.chanceDescricao}>{descreverDiferenca(diferencaNota)}</p>
    </aside>
  )
}

// Uma universidade pode ter várias ofertas (uma por campus ou página do curso no site)
function descreverContagem(lista: OfertaCurso[]) {
  const universidades = new Set(lista.map((oferta) => oferta.universidade.id)).size
  const textoUniversidades = universidades === 1 ? '1 universidade' : `${universidades} universidades`

  if (lista.length === universidades) return `Ofertado em ${textoUniversidades}.`
  return `Ofertado em ${textoUniversidades}, em ${lista.length} ofertas (uma por campus ou página do curso).`
}

export function VisaoGeral({ curso }: VisaoGeralProps) {
  const consultaOfertas = useOfertasCurso(curso.id)
  const favoritos = useFavoritarOferta()
  const ofertas = consultaOfertas.data
  const ofertaBase = ofertas ? escolherOfertaVisaoGeral(ofertas) : null
  const vagas = ofertas ? somarVagas(ofertas) : null

  function renderizarSobre() {
    if (consultaOfertas.isPending) {
      return (
        <AreaCarregando rotulo="Carregando a descrição do curso…" className={styles.esqueletoTexto}>
          <Esqueleto altura="1rem" />
          <Esqueleto altura="1rem" />
          <Esqueleto largura="70%" altura="1rem" />
        </AreaCarregando>
      )
    }

    if (!ofertaBase?.sobre) {
      return <p className={styles.semDados}>Ainda não temos uma descrição deste curso.</p>
    }

    const sigla = ofertaBase.universidade.sigla ?? ofertaBase.universidade.nome

    return (
      <>
        <TextoDoSite texto={ofertaBase.sobre} />
        <p className={styles.origem}>
          Visão geral baseada na {sigla}.
          {ofertaBase.urlOrigem && (
            <FonteOficial url={ofertaBase.urlOrigem} className={styles.origemLink} />
          )}
        </p>
      </>
    )
  }

  return (
    <div className={styles.layout}>
      <div className={styles.conteudoPrincipal}>
        <dl className={styles.cardsInformativos}>
          <div className={styles.cardInformativo}>
            <dt className={styles.cardRotulo}>Duração</dt>
            <dd className={styles.cardValorUnico}>
              {formatarDuracao(curso.duracaoSemestresMin, curso.duracaoSemestresMax)}
            </dd>
          </div>

          <div className={styles.cardInformativo}>
            <dt className={styles.cardRotulo}>Nota de corte Sisu (média)</dt>
            <dd className={styles.cardValorUnico}>
              {curso.notaCorteSisu !== null ? formatarNumero(curso.notaCorteSisu) : 'Não disponível'}
            </dd>
          </div>

          <div className={styles.cardInformativo}>
            <dt className={styles.cardRotulo}>Vagas por ano</dt>
            <dd className={styles.cardValorUnico}>
              {consultaOfertas.isPending ? (
                <Esqueleto largura="4rem" altura="1.5rem" />
              ) : vagas !== null ? (
                formatarInteiro(vagas)
              ) : (
                'Não disponível'
              )}
            </dd>
          </div>
        </dl>

        <section className={styles.secao} aria-labelledby="secao-sobre-curso">
          <h2 id="secao-sobre-curso">Sobre o curso</h2>
          {renderizarSobre()}
        </section>

        {ofertaBase?.mercadoTrabalho?.trim() && (
          <section className={styles.secao} aria-labelledby="secao-onde-trabalhar">
            <h2 id="secao-onde-trabalhar">Onde você pode trabalhar</h2>
            <TextoDoSite texto={ofertaBase.mercadoTrabalho} />
          </section>
        )}

        <section id="instituicoes" className={styles.secao} aria-labelledby="secao-instituicoes">
          <h2 id="secao-instituicoes">Universidades que ofertam o curso</h2>

          <EstadoConsulta
            consultas={[consultaOfertas]}
            carregando={<EsqueletoLista rotulo="Carregando as universidades…" />}
            tituloErro="Não foi possível carregar as universidades"
            compacto
          >
            {([lista]) =>
              lista.length === 0 ? (
                <p className={styles.vazio} role="status">
                  Ainda não encontramos universidades com este curso nas fontes oficiais.
                </p>
              ) : (
                <>
                  <p className={styles.contagem}>{descreverContagem(lista)} Salve no coração a que você quer acompanhar.</p>

                  {favoritos.erro && (
                    <AvisoErro>Não foi possível atualizar seus favoritos. {favoritos.erro}</AvisoErro>
                  )}

                  <ul className={styles.ofertas}>
                    {lista.map((oferta) => (
                      <li key={oferta.id}>
                        <CardOferta
                          oferta={oferta}
                          favorita={favoritos.ehFavorita(oferta.id)}
                          alternandoFavorita={favoritos.alternando(oferta.id)}
                          onAlternarFavorita={() => favoritos.alternarFavorita(oferta.id)}
                        />
                      </li>
                    ))}
                  </ul>
                </>
              )
            }
          </EstadoConsulta>
        </section>
      </div>

      <div className={styles.colunaLateral}>
        <CartaoChance notaCorte={curso.notaCorteSisu} />

        <Link to={ROTAS.formasDeIngresso} className={styles.botaoIngresso}>
          Como ingressar neste curso
        </Link>

        <a href="#instituicoes" className={styles.botaoSecundario}>
          Ver universidades que ofertam
        </a>
      </div>
    </div>
  )
}
