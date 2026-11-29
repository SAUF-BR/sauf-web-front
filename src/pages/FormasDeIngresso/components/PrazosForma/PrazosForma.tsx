import { Link } from 'react-router-dom'
import { Esqueleto } from '../../../../components/ui/Esqueleto/Esqueleto'
import { usePrazosForma } from '../../../../features/formasIngresso/prazos'
import type { FormaIngresso, PrazoComDatas, SituacaoPrazo } from '../../../../features/formasIngresso/types'
import { formatarDataExtenso } from '../../../../lib/utils'
import { ROTAS } from '../../../../routes/paths'
import { SecaoForma } from '../SecaoForma/SecaoForma'
import styles from './PrazosForma.module.scss'

type PrazosFormaProps = {
  forma: FormaIngresso
}

// Sem data não tem rótulo: o período já diz "A definir"
const Rotulo_situacao: Record<SituacaoPrazo, string | null> = {
  concluido: 'Encerrado',
  atual: 'Acontecendo agora',
  futuro: 'Próximo',
  'sem-data': null,
}

function formatarPeriodo({ inicio, fim }: PrazoComDatas) {
  if (!inicio) return 'A definir'
  if (!fim) return formatarDataExtenso(inicio, { comAno: true })

  return `${formatarDataExtenso(inicio)} a ${formatarDataExtenso(fim, { comAno: true })}`
}

export function PrazosForma({ forma }: PrazosFormaProps) {
  const { prazos, carregando } = usePrazosForma(forma)

  return (
    <SecaoForma id="prazos" titulo="Prazos">
      {carregando && (
        <span role="status" className={styles.somenteLeitor}>
          Carregando as datas…
        </span>
      )}
      <ol className={styles.prazos} aria-busy={carregando}>
        {prazos.map((prazo) => (
          <li key={prazo.titulo} className={`${styles.prazo} ${styles[prazo.situacao]}`}>
            <span className={styles.ponto} aria-hidden="true" />
            {Rotulo_situacao[prazo.situacao] && (
              <span className={styles.situacao}>{Rotulo_situacao[prazo.situacao]}</span>
            )}
            <strong className={styles.titulo}>{prazo.titulo}</strong>
            {carregando ? (
              <Esqueleto largura="70%" altura="1.3125rem" />
            ) : (
              <span className={styles.periodo}>{formatarPeriodo(prazo)}</span>
            )}
          </li>
        ))}
      </ol>

      <p className={styles.nota}>
        As datas vêm do <Link to={ROTAS.calendario}>calendário</Link>. Sem data oficial
        divulgada, o prazo aparece como "A definir".
      </p>
    </SecaoForma>
  )
}
