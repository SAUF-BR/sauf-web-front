
import { useState } from 'react'
import { useParams } from 'react-router-dom'

import { useCurso, useOferta } from '../../features/cursos/hooks'

import { CursoDetalheHeader } from './components/CursoDetalheHeader/CursoDetalheHeader'
import {
  NavegacaoAbas,
  type AbaCurso,
} from './components/NavegacaoAbas/NavegacaoAbas'

import { VisaoGeral } from './abas/VisaoGeral/VisaoGeral'
//import { MercadoSalarios } from './abas/MercadoSalarios/MercadoSalarios'
import { CursosParecidos } from './abas/CursosParecidos/CursosParecidos'

import styles from './index.module.scss'

export default function CursoDetalhe() {
  const { ofertaId } = useParams<{ ofertaId: string }>()

  const [abaAtiva, setAbaAtiva] = useState<AbaCurso>('visao-geral')

  const {
    data: oferta,
    isLoading: carregandoOferta,
    isError: erroOferta,
  } = useOferta(ofertaId)

  // Mantido temporariamente para a aba Mercado e Salários.
  const { data: curso } = useCurso(oferta?.curso.id)

  if (carregandoOferta) {
    return (
      <main className={styles.page}>
        <p>Carregando oferta...</p>
      </main>
    )
  }

  if (erroOferta || !oferta) {
    return (
      <main className={styles.page}>
        <h1>Oferta não encontrada</h1>
        <p>
          Não encontramos uma oferta com esse identificador.
        </p>
      </main>
    )
  }

  return (
    <main className={styles.page}>
      <CursoDetalheHeader oferta={oferta} />

      <div className={styles.container}>
        <NavegacaoAbas
          abaAtiva={abaAtiva}
          onChange={setAbaAtiva}
        />

        <section className={styles.conteudo}>
          {abaAtiva === 'visao-geral' && (
            <VisaoGeral oferta={oferta} />
          )}

          {/* {abaAtiva === 'mercado-salarios' && (
            curso ? (
              <MercadoSalarios curso={curso} />
            ) : (
              <p>Dados do curso não disponíveis.</p>
            )
          )} */}

          {abaAtiva === 'cursos-parecidos' && (
            <CursosParecidos oferta={oferta} />
          )}
        </section>
      </div>
    </main>
  )
}
