import { useSearchParams } from 'react-router-dom'
import { CabecalhoListagem, Listagem } from '../../components/layout/Listagem'
import { formasIngressoMock } from '../../features/formasIngresso/mocks'
import type { FormaIngressoId } from '../../features/formasIngresso/types'
import { FormasIngressoConteudo } from './components/FormasIngressoConteudo/FormasIngressoConteudo'
import { NavegacaoFormas } from './components/NavegacaoFormas/NavegacaoFormas'

const Forma_padrao: FormaIngressoId = 'prouni'

export function FormasIngresso() {
  // A forma escolhida fica na URL (?forma=sisu): dá para mandar o link de uma delas
  const [parametros, setParametros] = useSearchParams()
  const formaAtual =
    formasIngressoMock.find((forma) => forma.id === parametros.get('forma')) ??
    formasIngressoMock.find((forma) => forma.id === Forma_padrao) ??
    formasIngressoMock[0]

  function selecionar(id: FormaIngressoId) {
    setParametros({ forma: id }, { replace: true })
    window.scrollTo(0, 0)
  }

  return (
    <Listagem
      rotuloBusca="Formas de ingresso"
      rotuloResultados={formaAtual.nome}
      rotuloLateral="Escolha a forma de ingresso"
      cabecalho={
        <CabecalhoListagem
          titulo="Formas de ingresso"
          contador="Como funcionam o ProUni, o Sisu, o Fies e o ENEM, com os prazos do calendário."
        />
      }
      filtros={
        <NavegacaoFormas
          formas={formasIngressoMock}
          formaSelecionada={formaAtual.id}
          onSelecionar={selecionar}
        />
      }
    >
      <FormasIngressoConteudo key={formaAtual.id} forma={formaAtual} />
    </Listagem>
  )
}
