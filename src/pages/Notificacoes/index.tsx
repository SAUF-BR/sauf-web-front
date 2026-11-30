import { Button } from '../../components/ui/Botao/Botao'
import { Carregando } from '../../components/ui/Carregando/Carregando'
import { EstadoErro } from '../../components/ui/EstadoErro/EstadoErro'
import {
  contarNaoLidas,
  NotificacaoItem,
  useMarcarTodasComoLidas,
  useNotificacoes,
} from '../../features/notificacoes'
import styles from './index.module.scss'

export default function Notificacoes() {
  const consulta = useNotificacoes()
  const marcarTodas = useMarcarTodasComoLidas()
  const notificacoes = consulta.data ?? []
  const naoLidas = contarNaoLidas(notificacoes)

  return (
    <main className={styles.page}>
      <header className={styles.cabecalho}>
        <div>
          <h1 className={styles.titulo}>Notificações</h1>
          {!consulta.isPending && (
            <p className={styles.resumo}>
              {naoLidas > 0
                ? `${naoLidas} não lida${naoLidas > 1 ? 's' : ''} de ${notificacoes.length}`
                : notificacoes.length > 0
                  ? `${notificacoes.length} notificaç${notificacoes.length > 1 ? 'ões' : 'ão'}`
                  : 'Nenhuma notificação por enquanto'}
            </p>
          )}
        </div>

        {naoLidas > 0 && (
          <Button
            variant="outline"
            onClick={() => marcarTodas.mutate()}
            disabled={marcarTodas.isPending}
            carregando={marcarTodas.isPending}
          >
            Marcar todas como lidas
          </Button>
        )}
      </header>

      {renderizarConteudo()}
    </main>
  )

  function renderizarConteudo() {
    if (consulta.isPending) {
      return <Carregando mensagem="Carregando notificações…" className={styles.estado} />
    }

    // Erro só esconde a lista se nunca chegou a carregar; refetch em segundo plano mantém a tela
    if (consulta.isLoadingError) {
      return (
        <EstadoErro
          titulo="Não foi possível carregar as notificações"
          descricao={consulta.error?.message}
          onTentarDeNovo={() => void consulta.refetch()}
          tentando={consulta.isFetching}
          className={styles.estado}
        />
      )
    }

    if (notificacoes.length === 0) {
      return (
        <p className={styles.vazio}>
          Quando um prazo do seu calendário ou um novo evento acontecer, ele aparece aqui.
        </p>
      )
    }

    return (
      <ul className={styles.lista}>
        {notificacoes.map((notificacao) => (
          <NotificacaoItem key={notificacao.id} notificacao={notificacao} />
        ))}
      </ul>
    )
  }
}
