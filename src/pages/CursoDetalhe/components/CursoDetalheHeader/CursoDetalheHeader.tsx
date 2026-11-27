
import { Breadcrumb } from '../../../../components/ui/Breadcrumb/Breadcrumb'
import type { Oferta } from '../../../../features/cursos/types'
import {
  ROTULO_GRAU,
  ROTULO_MODALIDADE,
} from '../../../../features/cursos/utils'
import { ROTAS } from '../../../../routes/paths'
import styles from './CursoDetalheHeader.module.scss'
import { Imagem } from '../../../../components/ui/Imagem/Imagem'
import { Tag } from '../../../../components/ui/Tag/Tag'

interface CursoDetalheHeaderProps {
  oferta: Oferta
}

export function CursoDetalheHeader({
  oferta,
}: CursoDetalheHeaderProps) {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Breadcrumb
          itens={[
            { rotulo: 'Início', para: ROTAS.inicio },
            { rotulo: 'Cursos', para: ROTAS.cursos },
            { rotulo: oferta.curso.nome },
          ]}
          className={styles.breadcrumb}
        />

        <div className={styles.principal}>
          <Imagem
            src={null}
            alt={`Imagem do curso ${oferta.curso.nome}`}
            rotuloPlaceholder="🎓"
            className={styles.imagem}
          />

          <div className={styles.informacoes}>
            <h1>{oferta.curso.nome}</h1>

            <p className={styles.area}>
              {oferta.universidade.nome}
              {oferta.cidade && oferta.uf
                ? ` | ${oferta.cidade} - ${oferta.uf}`
                : oferta.cidade
                  ? ` | ${oferta.cidade}`
                  : oferta.uf
                    ? ` | ${oferta.uf}`
                    : ''}
            </p>

            <div className={styles.tags}>
              {oferta.opcoes.map((opcao, index) => (
                <Tag
                  key={`${opcao.grau}-${opcao.turno}-${index}`}
                  variant="destaque"
                >
                  {ROTULO_GRAU[opcao.grau]}
                </Tag>
              ))}

              {oferta.modalidade && (
                <Tag variant="neutro">
                  {ROTULO_MODALIDADE[oferta.modalidade]}
                </Tag>
              )}

              {oferta.turno && (
                <Tag variant="neutro">
                  {oferta.turno}
                </Tag>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
