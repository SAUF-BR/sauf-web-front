import { useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { AvisoErro } from '../../components/ui/AvisoErro/AvisoErro'
import { Card } from '../../components/ui/Card/Card'
import { Carregando } from '../../components/ui/Carregando/Carregando'
import { EstadoErro } from '../../components/ui/EstadoErro/EstadoErro'
import {
  contarRespondidas,
  estimarMinutosRestantes,
  obterNumeroParaContinuar,
  useFinalizarTeste,
  useProgressoTeste,
  useQuestionario,
  useSalvarResposta,
} from '../../features/testeVocacional'
import { ROTAS } from '../../routes/paths'
import { BarraTopoTeste } from './components/BarraTopoTeste/BarraTopoTeste'
import { GradeProgresso } from './components/GradeProgresso/GradeProgresso'
import { NavegacaoPergunta } from './components/NavegacaoPergunta/NavegacaoPergunta'
import { OpcaoResposta } from './components/OpcaoResposta/OpcaoResposta'
import styles from './Perguntas.module.scss'

export default function Perguntas() {
  const navigate = useNavigate()
  const [searchParams, setSearchParams] = useSearchParams()
  const questionario = useQuestionario()
  const progresso = useProgressoTeste()
  const salvarResposta = useSalvarResposta()
  const finalizarTeste = useFinalizarTeste()

  // Calculado em todo render para que os hooks (useEffect abaixo) sejam chamados na
  // mesma ordem, inclusive quando as consultas ainda estão carregando (regra do React).
  const perguntas = questionario.data ?? []
  const respostas = progresso.data?.respostas ?? {}
  const total = perguntas.length

  const numeroNaUrl = Number(searchParams.get('pergunta'))
  const urlValida =
    total > 0 && Number.isInteger(numeroNaUrl) && numeroNaUrl >= 1 && numeroNaUrl <= total
  const numero = urlValida
    ? numeroNaUrl
    : total > 0
      ? obterNumeroParaContinuar(perguntas, respostas)
      : 1

  // Sem ?pergunta=N na URL, obterNumeroParaContinuar retorna a próxima sem resposta e,
  // ao salvar uma resposta, a conta muda e a tela "pula" sozinha. Travamos o número na URL
  // para a pergunta só mudar quando o usuário clicar em Anterior/Próxima/Pular.
  useEffect(() => {
    if (total > 0 && !urlValida) {
      setSearchParams({ pergunta: String(numero) }, { replace: true })
    }
  }, [total, urlValida, numero, setSearchParams])

  // Erro numa atualização em segundo plano não esconde o teste já na tela
  if (questionario.isLoadingError || progresso.isLoadingError) {
    const comErro = [questionario, progresso].filter((consulta) => consulta.isLoadingError)

    return (
      <main className={styles.mensagem}>
        <EstadoErro
          titulo="Não foi possível carregar o teste"
          descricao={comErro[0].error?.message}
          onTentarDeNovo={() => comErro.forEach((consulta) => void consulta.refetch())}
          tentando={comErro.some((consulta) => consulta.isFetching)}
        />
      </main>
    )
  }

  if (questionario.isPending || progresso.isPending) {
    return (
      <main className={styles.mensagem}>
        <Carregando mensagem="Carregando o teste…" atraso />
      </main>
    )
  }

  const pergunta = perguntas[numero - 1]
  const alternativaSelecionada = respostas[pergunta.id] ?? null
  const ultima = numero === total
  const podeConcluir = contarRespondidas(respostas) > 0 && !finalizarTeste.isPending

  function irPara(novoNumero: number) {
    setSearchParams({ pergunta: String(novoNumero) })
    window.scrollTo({ top: 0 })
  }

  function selecionar(alternativaId: string) {
    salvarResposta.mutate({ perguntaId: pergunta.id, alternativaId })
  }

  function pular() {
    if (!(pergunta.id in respostas)) {
      salvarResposta.mutate({ perguntaId: pergunta.id, alternativaId: null })
    }
    if (!ultima) irPara(numero + 1)
    else if (podeConcluir) concluir()
  }

  function concluir() {
    finalizarTeste.mutate(undefined, {
      onSuccess: () => navigate(ROTAS.testeVocacionalResultado),
    })
  }

  return (
    <main>
      <BarraTopoTeste
        numero={numero}
        total={total}
        minutosRestantes={estimarMinutosRestantes(total - numero + 1)}
      />

      <div className={styles.corpo}>
        <section className={styles.pergunta} aria-labelledby="enunciado">
          <p className={styles.categoria}>{pergunta.categoria}</p>
          <h1 id="enunciado" className={styles.enunciado}>
            {pergunta.enunciado}
          </h1>
          <p className={styles.instrucao}>{pergunta.instrucao}</p>

          <div role="radiogroup" aria-labelledby="enunciado" className={styles.opcoes}>
            {pergunta.alternativas.map((alternativa) => (
              <OpcaoResposta
                key={alternativa.id}
                nome={pergunta.id}
                alternativa={alternativa}
                selecionada={alternativa.id === alternativaSelecionada}
                onSelecionar={selecionar}
              />
            ))}
          </div>

          {finalizarTeste.isError && <AvisoErro>{finalizarTeste.error.message}</AvisoErro>}

          <NavegacaoPergunta
            podeVoltar={numero > 1}
            podeAvancar={ultima ? podeConcluir : !!alternativaSelecionada}
            ultima={ultima}
            concluindo={finalizarTeste.isPending}
            onAnterior={() => irPara(numero - 1)}
            onPular={pular}
            onProxima={ultima ? concluir : () => irPara(numero + 1)}
          />
        </section>

        <aside className={styles.lateral}>
          <GradeProgresso perguntas={perguntas} numeroAtual={numero} respostas={respostas} />

          <Card className={styles.comoUsamos}>
            <h2 className={styles.comoUsamosTitulo}>Como usamos isso</h2>
            <p className={styles.comoUsamosTexto}>
              O resultado indica áreas de afinidade e recomenda cursos. Ele não substitui
              orientação profissional.
            </p>
          </Card>
        </aside>
      </div>
    </main>
  )
}
