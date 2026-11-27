
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'

import { Card } from '../../../../components/ui/Card/Card'
import { Imagem } from '../../../../components/ui/Imagem/Imagem'
import { Tag } from '../../../../components/ui/Tag/Tag'
import { BotaoFavorito } from '../../../../features/favoritos/components/BotaoFavorito/BotaoFavorito'

import {
  useAlternarCursoFavorito,
  useCursosFavoritosIds,
} from '../../../../features/favoritos/hooks'

import { useUsuarioAtual } from '../../../../features/auth/hooks'

import { ROTAS } from '../../../../routes/paths'
import type { Oferta } from '../../../../features/cursos/types'
import {
  ROTULO_MODALIDADE,
  ROTULO_GRAU,
} from '../../../../features/cursos/utils'

import styles from './CursoListCard.module.scss'

type CursoListCardProps = {
  oferta: Oferta
}

export function CursoListCard({ oferta }: CursoListCardProps) {
  const navigate = useNavigate()
  const location = useLocation()

  const { data: usuario, isLoading: carregandoUsuario } = useUsuarioAtual()
  const logado = Boolean(usuario)

  const { data: favoritosIds } = useCursosFavoritosIds({
    enabled: logado,
  })

  const alternarFavorito = useAlternarCursoFavorito()
  const ativo = favoritosIds?.has(oferta.id) ?? false

  function handleAlternarFavorito() {
    if (carregandoUsuario) return

    if (!logado) {
      navigate(ROTAS.login, {
        state: { de: location },
      })
      return
    }

    alternarFavorito.mutate({
      cursoId: oferta.id,
      favoritar: !ativo,
    })
  }

  const duracao =
    oferta.duracaoSemestres !== null
      ? `${oferta.duracaoSemestres} semestres`
      : oferta.duracaoTexto?.trim() || null

  return (
    <Card className={styles.card}>
      <div className={styles.imagemContainer}>
        <Imagem
          src={null}
          alt={`Curso de ${oferta.curso.nome}`}
          className={styles.imagem}
        />

        <BotaoFavorito
          ativo={ativo}
          nomeItem={`${oferta.curso.nome} - ${oferta.universidade.sigla}`}
          onAlternar={handleAlternarFavorito}
          disabled={carregandoUsuario || alternarFavorito.isPending}
          className={styles.favorito}
        />
      </div>

      <div className={styles.corpo}>
        <h3 className={styles.nome}>{oferta.curso.nome}</h3>

        <p className={styles.ofertas}>
          {oferta.universidade.nome}
        </p>

        <div className={styles.tags}>
          {oferta.modalidade && (
            <Tag>{ROTULO_MODALIDADE[oferta.modalidade]}</Tag>
          )}

          {oferta.opcoes.map((opcao, index) => (
            <Tag key={`${opcao.grau}-${opcao.turno}-${index}`}>
              {ROTULO_GRAU[opcao.grau]}
              {opcao.turno ? ` - ${opcao.turno}` : ''}
            </Tag>
          ))}

          {duracao && (
            <div className={styles.duracao}>
              <Tag>{duracao}</Tag>
            </div>
          )}
        </div>

        <div className={styles.rodape}>
          <div>
            <span className={styles.destaqueRotulo}>
              Nota de corte SISU
            </span>

            <span className={styles.destaqueValor}>
              {oferta.notaCorteSisu ?? '—'}
            </span>
          </div>

          <Link
            to={ROTAS.cursoDetalhe(oferta.id)}
            className={styles.link}
          >
            Ver detalhes
            <ChevronRight size="1em" />
          </Link>
        </div>
      </div>
    </Card>
  )
}
