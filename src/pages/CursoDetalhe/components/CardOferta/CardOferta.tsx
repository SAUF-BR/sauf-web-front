import { useId } from 'react'
import { ChevronDown } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Card } from '../../../../components/ui/Card/Card'
import { FonteOficial } from '../../../../components/ui/FonteOficial/FonteOficial'
import { Tag } from '../../../../components/ui/Tag/Tag'
import {
  formatarDuracaoOferta,
  formatarLocal,
  ROTULO_GRAU_OFERTA,
  ROTULO_MODALIDADE,
  type OfertaCurso,
} from '../../../../features/cursos'
import { BotaoFavorito } from '../../../../features/favoritos'
import { formatarData, formatarInteiro, formatarNumero } from '../../../../lib/utils'
import { ROTAS } from '../../../../routes/paths'
import { TextoDoSite } from '../TextoDoSite/TextoDoSite'
import styles from './CardOferta.module.scss'

type CardOfertaProps = {
  oferta: OfertaCurso
  favorita: boolean
  alternandoFavorita?: boolean
  onAlternarFavorita: () => void
}

function rotuloOpcao({ grau, turno }: OfertaCurso['opcoes'][number]) {
  return turno ? `${ROTULO_GRAU_OFERTA[grau]} · ${turno}` : ROTULO_GRAU_OFERTA[grau]
}

// Uma universidade que oferta o curso, com os dados e os textos da página oficial
export function CardOferta({
  oferta,
  favorita,
  alternandoFavorita = false,
  onAlternarFavorita,
}: CardOfertaProps) {
  const tituloId = useId()
  const { universidade } = oferta
  const sigla = universidade.sigla ?? universidade.nome.slice(0, 4).toUpperCase()
  const local = formatarLocal(oferta)
  // A mesma universidade pode ter várias ofertas: a cidade diferencia os corações
  const nomeAcessivel = [`${oferta.curso.nome} · ${sigla}`, oferta.cidade].filter(Boolean).join(', ')
  const duracao = formatarDuracaoOferta(oferta)
  // A página às vezes tem um nome próprio (ex.: "Agronomia - Campus Santa Helena")
  const nomeProprio =
    oferta.nomeNoSite.trim().toLowerCase() !== oferta.curso.nome.trim().toLowerCase()
      ? oferta.nomeNoSite
      : null

  return (
    <Card className={styles.card}>
      <article aria-labelledby={tituloId}>
        <header className={styles.cabecalho}>
          <span className={styles.sigla} aria-hidden="true">
            {sigla}
          </span>

          <div className={styles.identificacao}>
            <h3 id={tituloId} className={styles.universidade}>
              <Link to={ROTAS.universidadeDetalhe(universidade.id)}>{universidade.nome}</Link>
            </h3>
            <p className={styles.local}>
              {[nomeProprio, local].filter(Boolean).join(' · ') || 'Local não informado'}
            </p>
          </div>

          <BotaoFavorito
            ativo={favorita}
            nomeItem={nomeAcessivel}
            // Sem disabled enquanto salva: o botão desabilitado perderia o foco do teclado
            onAlternar={() => !alternandoFavorita && onAlternarFavorita()}
            className={styles.favorito}
          />
        </header>

        <ul className={styles.selos} aria-label="Características da oferta">
          {oferta.opcoes.map((opcao) => (
            <li key={`${opcao.grau}-${opcao.turno}`}>
              <Tag variant="destaque">{rotuloOpcao(opcao)}</Tag>
            </li>
          ))}
          {oferta.modalidade && (
            <li>
              <Tag>{ROTULO_MODALIDADE[oferta.modalidade]}</Tag>
            </li>
          )}
          {oferta.gratuito !== null && (
            <li>
              <Tag>{oferta.gratuito ? 'Gratuito' : 'Pago'}</Tag>
            </li>
          )}
        </ul>

        <dl className={styles.dados}>
          <div className={styles.dado}>
            <dt>Duração</dt>
            <dd>{duracao ?? 'Não informada'}</dd>
          </div>
          <div className={styles.dado}>
            <dt>Nota de corte Sisu</dt>
            <dd>
              {oferta.notaCorteSisu !== null ? (
                <>
                  {formatarNumero(oferta.notaCorteSisu)}
                  <span className={styles.detalheDado}>
                    {[oferta.notaCorteSisuTurno, oferta.notaCorteSisuAno && `Sisu ${oferta.notaCorteSisuAno}`]
                      .filter(Boolean)
                      .join(' · ')}
                  </span>
                </>
              ) : (
                <>
                  Sem Sisu
                  <span className={styles.detalheDado}>Vestibular próprio</span>
                </>
              )}
            </dd>
          </div>
          <div className={styles.dado}>
            <dt>Vagas por ano</dt>
            <dd>{oferta.vagas !== null ? formatarInteiro(oferta.vagas) : 'Não informadas'}</dd>
          </div>
        </dl>

        {oferta.sobre?.trim() && (
          <details className={styles.texto}>
            <summary>
              Sobre o curso nesta universidade
              <ChevronDown size={18} aria-hidden="true" className={styles.seta} />
            </summary>
            <TextoDoSite texto={oferta.sobre} />
          </details>
        )}

        {oferta.mercadoTrabalho?.trim() && (
          <details className={styles.texto}>
            <summary>
              Mercado de trabalho
              <ChevronDown size={18} aria-hidden="true" className={styles.seta} />
            </summary>
            <TextoDoSite texto={oferta.mercadoTrabalho} />
          </details>
        )}

        <footer className={styles.rodape}>
          {oferta.urlOrigem && (
            <FonteOficial url={oferta.urlOrigem} rotulo="Página oficial do curso" />
          )}
          <p className={styles.fontes}>
            Textos, duração e turnos: site da {sigla}, coletados em {formatarData(oferta.coletadaEm)}.
            Vagas e gratuidade: Censo da Educação Superior (Inep).
            {oferta.notaCorteSisu !== null &&
              ` Nota de corte: Sisu${oferta.notaCorteSisuAno ? ` ${oferta.notaCorteSisuAno}` : ''} (MEC), ampla concorrência.`}
          </p>
        </footer>
      </article>
    </Card>
  )
}
