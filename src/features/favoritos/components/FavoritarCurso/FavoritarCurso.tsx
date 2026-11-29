import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { X } from 'lucide-react'
import { Dialog, Heading, Modal, ModalOverlay } from 'react-aria-components/Modal'
import { EstadoConsulta } from '../../../../components/ui/EstadoConsulta/EstadoConsulta'
import { EsqueletoLista } from '../../../../components/ui/Esqueleto/Esqueleto'
import { ROTAS } from '../../../../routes/paths'
import { useUsuarioAtual } from '../../../auth/hooks'
import { useOfertasCurso } from '../../../cursos/hooks'
import { formatarLocal, ROTULO_GRAU_OFERTA } from '../../../cursos/ofertas'
import type { OfertaCurso } from '../../../cursos/types'
import { ROTULO_MODALIDADE } from '../../../cursos/utils'
import { useCursosComOfertaFavorita, useFavoritarOferta } from '../../hooks'
import type { CursoFavoritoApi } from '../../types'
import { BotaoFavorito } from '../BotaoFavorito/BotaoFavorito'
import styles from './FavoritarCurso.module.scss'

type FavoritarCursoProps = {
  curso: { id: string; nome: string }
  className?: string
}

// Só para a lista de favoritos já ter a oferta; ela é buscada de novo logo depois
function paraFavorito(oferta: OfertaCurso): CursoFavoritoApi {
  return {
    id: oferta.id,
    curso: oferta.curso,
    universidade: oferta.universidade as CursoFavoritoApi['universidade'],
    opcoes: oferta.opcoes,
    modalidade: oferta.modalidade ?? 'presencial',
    duracaoSemestres: oferta.duracaoSemestres,
    duracaoTexto: oferta.duracaoTexto,
    cidade: oferta.cidade ?? '',
    uf: (oferta.uf ?? '') as CursoFavoritoApi['uf'],
    vagas: oferta.vagas,
    gratuito: oferta.gratuito,
    notaCorteSisu: oferta.notaCorteSisu,
    mensalidade: null,
  }
}

function resumoOferta(oferta: OfertaCurso) {
  const graus = [...new Set(oferta.opcoes.map((opcao) => ROTULO_GRAU_OFERTA[opcao.grau]))]

  return [
    formatarLocal(oferta),
    oferta.modalidade && ROTULO_MODALIDADE[oferta.modalidade],
    graus.join(', '),
  ]
    .filter(Boolean)
    .join(' · ')
}

// Favorito é por oferta (D-38): o coração do card do curso abre a lista das universidades
// e cada uma tem o seu coração. O do card fica cheio se alguma estiver salva (D-114).
export function FavoritarCurso({ curso, className }: FavoritarCursoProps) {
  const { data: usuario } = useUsuarioAtual()
  const [aberto, setAberto] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()
  const comFavorito = useCursosComOfertaFavorita()
  const ativo = comFavorito.data?.has(curso.id) ?? false

  function abrir() {
    if (!usuario) {
      navigate(ROTAS.login, { state: { de: location } })
      return
    }

    setAberto(true)
  }

  return (
    <>
      <BotaoFavorito
        ativo={ativo}
        nomeItem={curso.nome}
        onAlternar={abrir}
        abreJanela={Boolean(usuario)}
        className={className}
      />

      <ModalOverlay
        isOpen={aberto}
        onOpenChange={setAberto}
        isDismissable
        className={styles.overlay}
      >
        <Modal className={styles.modal}>
          <Dialog className={styles.dialog}>
            <header className={styles.cabecalho}>
              <div>
                <Heading slot="title" className={styles.titulo}>
                  Favoritar {curso.nome}
                </Heading>
                <p className={styles.subtitulo}>
                  Escolha as universidades. Cada uma fica salva separada nos seus favoritos.
                </p>
              </div>
              <button
                type="button"
                className={styles.fechar}
                onClick={() => setAberto(false)}
                aria-label="Fechar"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </header>

            <ListaOfertas cursoId={curso.id} />

            <footer className={styles.rodape}>
              <Link to={ROTAS.cursoDetalhe(curso.id)} className={styles.link}>
                Ver o curso
              </Link>
              <Link to={ROTAS.favoritos} className={styles.link}>
                Meus favoritos
              </Link>
            </footer>
          </Dialog>
        </Modal>
      </ModalOverlay>
    </>
  )
}

// Só existe com a janela aberta: as ofertas são buscadas no primeiro clique
function ListaOfertas({ cursoId }: { cursoId: string }) {
  const consulta = useOfertasCurso(cursoId)
  const favoritar = useFavoritarOferta()

  return (
    <EstadoConsulta
      consultas={[consulta]}
      carregando={<EsqueletoLista rotulo="Carregando as universidades…" />}
      tituloErro="Não foi possível carregar as universidades"
      compacto
    >
      {([ofertas]) =>
        ofertas.length === 0 ? (
          <p className={styles.vazio}>Nenhuma universidade com este curso por enquanto.</p>
        ) : (
          <>
            <ul className={styles.lista}>
              {ofertas.map((oferta) => {
                const { universidade } = oferta
                const sigla = universidade.sigla ?? universidade.nome
                const nome = universidade.sigla
                  ? `${universidade.sigla} · ${universidade.nome}`
                  : universidade.nome
                // A mesma universidade pode ter várias ofertas: a cidade diferencia os corações
                const nomeAcessivel = [`${oferta.curso.nome} · ${sigla}`, oferta.cidade]
                  .filter(Boolean)
                  .join(', ')

                return (
                  <li key={oferta.id} className={styles.item}>
                    <div className={styles.textos}>
                      <span className={styles.universidade}>{nome}</span>
                      <span className={styles.detalhe}>{resumoOferta(oferta)}</span>
                    </div>
                    <BotaoFavorito
                      ativo={favoritar.ehFavorita(oferta.id)}
                      nomeItem={nomeAcessivel}
                      // Sem disabled: o botão desabilitado perde o foco e o Esc deixa de fechar a janela
                      onAlternar={() => {
                        if (!favoritar.alternando(oferta.id)) {
                          favoritar.alternarFavorita(oferta.id, paraFavorito(oferta))
                        }
                      }}
                      className={styles.coracao}
                    />
                  </li>
                )
              })}
            </ul>

            {favoritar.erro && (
              <p className={styles.erro} role="alert">
                {favoritar.erro}
              </p>
            )}
          </>
        )
      }
    </EstadoConsulta>
  )
}
