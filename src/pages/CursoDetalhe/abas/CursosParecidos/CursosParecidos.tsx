
import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronLeft, ChevronRight } from 'lucide-react'

import type { Oferta } from '../../../../features/cursos/types'
import { useCursosRelacionados } from '../../../../features/cursos/hooks'

import {
  formatarDuracao,
  ROTULO_MODALIDADE,
} from '../../../../features/cursos/utils'

import { formatarNumero } from '../../../../lib/utils/formatadores'
import { ROTAS } from '../../../../routes/paths'

import styles from './CursosParecidos.module.scss'

type CursosParecidosProps = {
  oferta: Oferta
}

export function CursosParecidos({ oferta }: CursosParecidosProps) {
  const {
    data,
    isLoading,
    isError,
  } = useCursosRelacionados(oferta.curso.nome)

  const cursoAtual = data?.cursoAtual
  const cursosParecidos = data?.cursos ?? []

  const cursosComparacao = useMemo(
    () => cursoAtual ? [cursoAtual, ...cursosParecidos] : [],
    [cursoAtual, cursosParecidos],
  )

  const [indiceAtual, setIndiceAtual] = useState(0)
  const [passo, setPasso] = useState(0)

  const carrosselRef = useRef<HTMLDivElement>(null)
  const listaRef = useRef<HTMLDivElement>(null)

  const quantidadeVisivel = 3

  const maxIndice = Math.max(
    0,
    cursosParecidos.length - quantidadeVisivel,
  )

  useEffect(() => {
    const carrossel = carrosselRef.current
    const lista = listaRef.current

    if (!carrossel || !lista) return

    const atualizarPasso = () => {
      const primeiroCard = lista.querySelector<HTMLElement>(
        '[data-card-curso]',
      )

      if (!primeiroCard) return

      const estilosLista = window.getComputedStyle(lista)
      const gap = Number.parseFloat(estilosLista.gap) || 0

      setPasso(primeiroCard.getBoundingClientRect().width + gap)
    }

    atualizarPasso()

    const observador = new ResizeObserver(atualizarPasso)
    observador.observe(carrossel)

    return () => observador.disconnect()
  }, [cursosParecidos.length])

  useEffect(() => {
    setIndiceAtual(0)
  }, [oferta.id])

  useEffect(() => {
    if (maxIndice === 0 || passo === 0) return

    const intervalo = window.setInterval(() => {
      setIndiceAtual((indice) =>
        indice >= maxIndice ? 0 : indice + 1,
      )
    }, 4000)

    return () => window.clearInterval(intervalo)
  }, [maxIndice, passo])

  function voltarCard() {
    setIndiceAtual((indice) =>
      indice <= 0 ? maxIndice : indice - 1,
    )
  }

  function avancarCard() {
    setIndiceAtual((indice) =>
      indice >= maxIndice ? 0 : indice + 1,
    )
  }

  function obterLinkCurso(nome: string) {
    return `${ROTAS.cursos}?busca=${encodeURIComponent(nome)}`
  }

  if (isLoading) {
    return (
      <section className={styles.container}>
        <p>Buscando cursos relacionados...</p>
      </section>
    )
  }

  if (isError || !data) {
    return (
      <section className={styles.container}>
        <p className={styles.vazio}>
          Não foi possível carregar os cursos relacionados.
        </p>
      </section>
    )
  }

  return (
    <section className={styles.container}>
      <div className={styles.cabecalho}>
        <div>
          <h2>Cursos parecidos com {oferta.curso.nome}</h2>

          <p>
            Cursos pertencentes à mesma área de conhecimento.
          </p>
        </div>
      </div>

      {cursosParecidos.length > 0 ? (
        <>
          <div className={styles.carrosselWrapper}>
            <button
              type="button"
              className={`${styles.seta} ${styles.setaEsquerda}`}
              onClick={voltarCard}
              aria-label="Ver cursos anteriores"
              disabled={maxIndice === 0}
            >
              <ChevronLeft size={20} />
            </button>

            <div
              className={styles.carrossel}
              ref={carrosselRef}
            >
              <div
                className={styles.listaCards}
                ref={listaRef}
                style={{
                  transform: `translateX(-${indiceAtual * passo}px)`,
                }}
              >
                {cursosParecidos.map((cursoParecido) => (
                  <article
                    className={styles.cardItem}
                    data-card-curso
                    key={cursoParecido.id}
                  >
                    <div className={styles.cardCurso}>
                      <div className={styles.imagemCurso}>
                        {cursoParecido.imagemUrl ? (
                          <img
                            src={cursoParecido.imagemUrl}
                            alt={`Imagem do curso ${cursoParecido.nome}`}
                          />
                        ) : (
                          <span>🎓</span>
                        )}
                      </div>

                      <div className={styles.cardConteudo}>
                        <h3>{cursoParecido.nome}</h3>

                        <div className={styles.tagsCurso}>
                          {cursoParecido.modalidades.map((modalidade) => (
                            <span key={modalidade}>
                              {ROTULO_MODALIDADE[modalidade]}
                            </span>
                          ))}

                          <span>
                            {formatarDuracao(
                              cursoParecido.duracaoSemestresMin,
                              cursoParecido.duracaoSemestresMax,
                            )}
                          </span>
                        </div>

                        <p className={styles.universidades}>
                          <strong>
                            {cursoParecido.totalUniversidades} universidades
                          </strong>{' '}
                          ofertam esse curso
                        </p>

                        <div className={styles.notaCorte}>
                          <span>NOTA DE CORTE SISU</span>

                          <strong>
                            {cursoParecido.notaCorteSisu !== null
                              ? formatarNumero(cursoParecido.notaCorteSisu)
                              : 'Não disponível'}
                          </strong>
                        </div>

                        <Link
                          to={obterLinkCurso(cursoParecido.nome)}
                          className={styles.botaoDetalhes}
                        >
                          Ver cursos
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <button
              type="button"
              className={`${styles.seta} ${styles.setaDireita}`}
              onClick={avancarCard}
              aria-label="Ver próximos cursos"
              disabled={maxIndice === 0}
            >
              <ChevronRight size={20} />
            </button>
          </div>

          <section className={styles.comparacao}>
            <h3>O que muda entre eles</h3>

            <div className={styles.tabelaContainer}>
              <table className={styles.tabela}>
                <thead>
                  <tr>
                    <th>Curso</th>
                    <th>Duração</th>
                    <th>Corte SISU</th>
                    <th>Área de conhecimento</th>
                  </tr>
                </thead>

                <tbody>
                  {cursosComparacao.map((cursoComparado) => (
                    <tr key={cursoComparado.id}>
                      <td>
                        <span className={styles.nomeCurso}>
                          {cursoComparado.nome}
                        </span>

                        {cursoAtual &&
                          cursoComparado.id === cursoAtual.id && (
                            <span className={styles.atual}>Atual</span>
                          )}
                      </td>

                      <td>
                        {formatarDuracao(
                          cursoComparado.duracaoSemestresMin,
                          cursoComparado.duracaoSemestresMax,
                        )}
                      </td>

                      <td>
                        {cursoComparado.notaCorteSisu !== null
                          ? formatarNumero(cursoComparado.notaCorteSisu)
                          : '—'}
                      </td>

                      <td>{cursoComparado.area}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </>
      ) : (
        <p className={styles.vazio}>
          Não encontramos outros cursos da mesma área para comparação.
        </p>
      )}
    </section>
  )
}
