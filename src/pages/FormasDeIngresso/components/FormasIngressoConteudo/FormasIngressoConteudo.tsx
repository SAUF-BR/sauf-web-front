import type { FormaIngresso } from '../../../../features/formasIngresso/types'
import { CabecalhoForma } from '../CabecalhoForma/CabecalhoForma'
import { EtapasInscricao } from '../EtapasInscricao/EtapasInscricao'
import { IndicadoresForma } from '../IndicadoresForma/IndicadoresForma'
import { LinksOficiais } from '../LinksOficiais/LinksOficiais'
import { PerguntasFrequentes } from '../PerguntasFrequentes/PerguntasFrequentes'
import { PrazosForma } from '../PrazosForma/PrazosForma'
import { RequisitosForma } from '../RequisitosForma/RequisitosForma'
import styles from './FormasIngressoConteudo.module.scss'

type FormasIngressoConteudoProps = {
  forma: FormaIngresso
}

export function FormasIngressoConteudo({ forma }: FormasIngressoConteudoProps) {
  return (
    <article className={styles.conteudo}>
      <CabecalhoForma
        categoria={forma.categoria}
        atualizadoEm={forma.atualizadoEm}
        nome={forma.nome}
        descricao={forma.descricao}
      />
      <IndicadoresForma indicadores={forma.indicadores} />
      <RequisitosForma requisitos={forma.requisitos} />
      <EtapasInscricao etapas={forma.etapas} />
      <PrazosForma forma={forma} />
      <PerguntasFrequentes perguntas={forma.perguntasFrequentes} />
      <LinksOficiais links={forma.linksOficiais} />
    </article>
  )
}
