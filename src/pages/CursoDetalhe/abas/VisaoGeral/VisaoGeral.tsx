
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { University } from 'lucide-react'

import type { Oferta } from '../../../../features/cursos/types'

import {
  formatarNumero,
  formatarInteiro,
} from '../../../../lib/utils/formatadores'

import { calcularChance } from '../../../../features/cursos/utils'

import { useUsuarioAtual } from '../../../../features/auth/hooks'

import { BotaoFavorito } from '../../../../features/favoritos/components/BotaoFavorito/BotaoFavorito'

import {
  useAlternarCursoFavorito,
  useCursosFavoritosIds,
} from '../../../../features/favoritos/hooks'

import { ROTAS } from '../../../../routes/paths'

import styles from './VisaoGeral.module.scss'

interface VisaoGeralProps {
  oferta: Oferta
}

export function VisaoGeral({ oferta }: VisaoGeralProps) {
  const navigate = useNavigate()
  const location = useLocation()

  const { data: usuario } = useUsuarioAtual()
  const logado = Boolean(usuario)

  const { data: favoritosIds } = useCursosFavoritosIds({
    enabled: logado,
  })

  const alternarFavorito = useAlternarCursoFavorito()

  const ativo = favoritosIds?.has(oferta.id) ?? false

  // Nota cadastrada pelo estudante
  const notaAluno = usuario?.notaEnem ?? null

  // Calcula a chance somente quando existe nota do estudante
  const chance = notaAluno !== null
    ? calcularChance(oferta.notaCorteSisu, notaAluno)
    : null

  const duracao =
    oferta.duracaoTexto ||
    (oferta.duracaoSemestres
      ? `${oferta.duracaoSemestres} semestres`
      : 'Não informada')

  function handleAlternarFavorito() {
    if (!logado) {
      navigate(ROTAS.login, {
        state: {
          de: location,
        },
      })
      return
    }

    alternarFavorito.mutate({
      cursoId: oferta.id,
      favoritar: !ativo,
    })
  }

  return (
    <div className={styles.layout}>
      <div className={styles.conteudoPrincipal}>
        <section className={styles.cardsInformativos}>
          <article className={styles.cardInformativo}>
            <span className={styles.cardRotulo}>DURAÇÃO</span>

            <strong className={styles.cardValorUnico}>
              {duracao}
            </strong>
          </article>

          <article className={styles.cardInformativo}>
            <span className={styles.cardRotulo}>NOTA DE CORTE</span>

            <strong className={styles.cardValorUnico}>
              {oferta.notaCorteSisu !== null
                ? formatarNumero(oferta.notaCorteSisu)
                : 'Não disponível'}
            </strong>
          </article>

          <article className={styles.cardInformativo}>
            <span className={styles.cardRotulo}>VAGAS</span>

            <strong className={styles.cardValorUnico}>
              {oferta.vagas !== null
                ? formatarInteiro(oferta.vagas)
                : 'Não disponível'}
            </strong>
          </article>
        </section>

        <section className={styles.secao}>
          <h2>Sobre o curso</h2>

          <p>
            {oferta.sobre ||
              `Não há uma descrição disponível para ${oferta.curso.nome} nesta instituição.`}
          </p>
        </section>

        <section className={styles.secao}>
          <h2>Instituição que oferta o curso</h2>

          <div className={styles.cardInstituicao}>
            <div className={styles.instituicaoPrincipal}>
              <div className={styles.logoInstituicao}>
                <University size={58} strokeWidth={1.5} />
              </div>

              <div className={styles.instituicaoInformacoes}>
                <strong className={styles.nomeInstituicao}>
                  {oferta.universidade.sigla} | {oferta.universidade.nome}
                </strong>

                <p>
                  {oferta.cidade && oferta.uf
                    ? `${oferta.cidade} - ${oferta.uf}`
                    : oferta.cidade ||
                      oferta.uf ||
                      'Localização não informada'}
                </p>

                <span className={styles.statusInstituicao}>
                  {oferta.gratuito === true
                    ? 'Oferta gratuita'
                    : oferta.gratuito === false
                      ? 'Oferta paga'
                      : 'Gratuidade não informada'}
                </span>
              </div>
            </div>
          </div>
        </section>
      </div>

      <div className={styles.colunaLateral}>
        <aside className={styles.chanceCard}>
          <p className={styles.chanceTitulo}>
            Sua chance estimada
          </p>

          {!logado ? (
            <>
              <div className={styles.chanceResultado}>
                <strong>Entre na sua conta</strong>
              </div>

              <p className={styles.chanceDescricao}>
                Faça login para consultar sua chance estimada de ingresso.
              </p>
            </>
          ) : notaAluno === null ? (
            <>
              <div className={styles.chanceResultado}>
                <strong>Nota não cadastrada</strong>
              </div>

              <p className={styles.chanceDescricao}>
                Cadastre sua nota do ENEM no perfil para visualizar sua chance estimada de ingresso neste curso.
              </p>
            </>
          ) : (
            <>
              <div className={styles.chanceResultado}>
                <strong>Sua média</strong>

                <span>
                  {formatarNumero(notaAluno)} pontos
                </span>
              </div>

              {chance && (
                <>
                  <div
                    className={styles.chanceBarra}
                    role="progressbar"
                    aria-label="Nota do aluno em relação à nota de corte"
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={chance.percentualNota ?? 0}
                  >
                    <div
                      className={`${styles.chanceProgresso} ${styles[chance.corChance]}`}
                      style={{
                        width: `${chance.percentualNota ?? 0}%`,
                      }}
                    />
                  </div>

                  <p className={styles.chanceDescricao}>
                    {chance.diferencaNota === null
                      ? 'Não há nota de corte disponível para comparação.'
                      : chance.diferencaNota > 0
                        ? `Faltam ${chance.diferencaNota} pontos para atingir a nota de corte de referência.`
                        : chance.diferencaNota < 0
                          ? `Sua nota está ${Math.abs(chance.diferencaNota)} pontos acima da nota de corte de referência.`
                          : 'Sua nota é igual à nota de corte de referência.'}
                  </p>
                </>
              )}
            </>
          )}
        </aside>

        <Link
          to={ROTAS.formasDeIngresso}
          className={styles.botaoIngresso}
        >
          Como ingressar neste curso
        </Link>

        <BotaoFavorito
          ativo={ativo}
          nomeItem={oferta.curso.nome}
          onAlternar={handleAlternarFavorito}
          disabled={logado && alternarFavorito.isPending}
          className={styles.botaoFavorito}
          mostrarTexto
        />
      </div>
    </div>
  )
}
