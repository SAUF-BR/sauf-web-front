import { Navigate, useNavigate } from 'react-router-dom'
import { AvisoErro } from '../../components/ui/AvisoErro/AvisoErro'
import { Button } from '../../components/ui/Botao/Botao'
import { Carregando } from '../../components/ui/Carregando/Carregando'
import { EstadoErro } from '../../components/ui/EstadoErro/EstadoErro'
import { ROTULO_AREA, useRefazerTeste, useResultadoTeste } from '../../features/testeVocacional'
import { ROTAS } from '../../routes/paths'
import { CursosRecomendados } from './components/CursosRecomendados/CursosRecomendados'
import { PainelAfinidades } from './components/PainelAfinidades/PainelAfinidades'
import styles from './Resultado.module.scss'

export default function Resultado() {
  const navigate = useNavigate()
  const { data: resultado, isPending, isLoadingError, error, refetch, isFetching } = useResultadoTeste()
  const refazer = useRefazerTeste()

  if (isPending) {
    return (
      <main className={styles.mensagem}>
        <Carregando mensagem="Carregando seu resultado…" atraso />
      </main>
    )
  }

  if (isLoadingError) {
    return (
      <main className={styles.mensagem}>
        <EstadoErro
          titulo="Não foi possível carregar o resultado"
          descricao={error.message}
          onTentarDeNovo={() => void refetch()}
          tentando={isFetching}
        />
      </main>
    )
  }

  if (!resultado) return <Navigate to={ROTAS.testeVocacional} replace />

  const areaPrincipal = resultado.areaPrincipal
  const area = ROTULO_AREA[areaPrincipal]

  function refazerTeste() {
    refazer.mutate(undefined, {
      onSuccess: () => navigate(ROTAS.testeVocacionalPerguntas),
    })
  }

  return (
    <main>
      <section className={styles.hero}>
        <div className={styles.heroConteudo}>
          <div className={styles.apresentacao}>
            <p className={styles.sobretitulo}>
              Resultado do teste vocacional · {resultado.totalRespostas} respostas
            </p>
            <h1 className={styles.titulo}>
              Sua área de maior afinidade é <em className={styles.destaque}>{area}</em>
            </h1>
            <p className={styles.descricao}>{resultado.descricao}</p>

            <div className={styles.acoes}>
              <Button onClick={() => navigate(ROTAS.busca(area))}>Ver cursos de {area}</Button>
              <Button variant="outline" carregando={refazer.isPending} onClick={refazerTeste}>
                Refazer o teste
              </Button>
            </div>

            {refazer.isError && <AvisoErro>{refazer.error.message}</AvisoErro>}
          </div>

          <PainelAfinidades afinidades={resultado.afinidades} concluidoEm={resultado.concluidoEm} />
        </div>
      </section>

      <div className={styles.conteudo}>
        {/* Passa o enum minusculo ('tecnologia' | 'saude' | 'educacao') — nao o rotulo
            capitalizado — para o mapeamento area vocacional -> codigo Cine funcionar. */}
        <CursosRecomendados area={areaPrincipal} />
      </div>
    </main>
  )
}
