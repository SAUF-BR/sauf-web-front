import type { ReactNode, SyntheticEvent } from 'react'
import { AvisoErro } from '../../ui/AvisoErro/AvisoErro'
import { BarraBusca } from '../../ui/BarraBusca/BarraBusca'
import { Button } from '../../ui/Botao/Botao'
import styles from './Listagem.module.scss'

type ListagemProps = {
  // Nomes das regiões para leitores de tela (ex.: "Busca de cursos", "Cursos encontrados")
  rotuloBusca: string
  rotuloResultados: string
  cabecalho: ReactNode
  busca?: ReactNode
  filtros: ReactNode
  // Nome da lateral para leitores de tela (padrão: "Filtros")
  rotuloLateral?: string
  children: ReactNode
}

// Molde das telas de listagem (universidades, cursos, formas de ingresso): topo com trilha,
// título e busca; lateral (em cima no celular) e o conteúdo ao lado
export function Listagem({
  rotuloBusca,
  rotuloResultados,
  cabecalho,
  busca,
  filtros,
  rotuloLateral = 'Filtros',
  children,
}: ListagemProps) {
  return (
    <main>
      <section className={styles.topo} aria-label={rotuloBusca}>
        <div className={styles.topoConteudo}>
          {cabecalho}
          {busca}
        </div>
      </section>

      <div className={styles.corpo}>
        <div className={styles.corpoConteudo}>
          <aside className={styles.lateral} aria-label={rotuloLateral}>
            {filtros}
          </aside>

          <section className={styles.resultados} aria-label={rotuloResultados}>
            {children}
          </section>
        </div>
      </div>
    </main>
  )
}

type BuscaListagemProps = {
  placeholder: string
  rotulo: string
  valorInicial?: string
  onBuscar: (termo: string) => void
}

// Busca por nome; apagar o texto do campo volta a mostrar tudo, sem precisar enviar
export function BuscaListagem({ placeholder, rotulo, valorInicial, onBuscar }: BuscaListagemProps) {
  function limparSeVazia(evento: SyntheticEvent<HTMLDivElement>) {
    if (evento.target instanceof HTMLInputElement && evento.target.value === '') {
      onBuscar('')
    }
  }

  return (
    <div className={styles.busca} onInput={limparSeVazia}>
      <BarraBusca
        placeholder={placeholder}
        rotulo={rotulo}
        defaultValue={valorInicial}
        onBuscar={onBuscar}
      />
    </div>
  )
}

type GradeResultadosProps = {
  atualizando: boolean
  children: ReactNode
}

export function GradeResultados({ atualizando, children }: GradeResultadosProps) {
  return (
    <ul className={`${styles.grade} ${atualizando ? styles.atualizando : ''}`} aria-busy={atualizando}>
      {children}
    </ul>
  )
}

export function ResultadoVazio({ children }: { children: ReactNode }) {
  return (
    <p className={styles.vazio} role="status">
      {children}
    </p>
  )
}

type RodapeResultadosProps = {
  mostrando: number
  total: number
  temMais: boolean
  carregandoMais: boolean
  erroCarregarMais: boolean
  mensagemErroCarregarMais: string
  desabilitado?: boolean
  onCarregarMais: () => void
}

// "Mostrando X de Y" e o botão "Carregar mais" (vira "Tentar de novo" depois de um erro)
export function RodapeResultados({
  mostrando,
  total,
  temMais,
  carregandoMais,
  erroCarregarMais,
  mensagemErroCarregarMais,
  desabilitado,
  onCarregarMais,
}: RodapeResultadosProps) {
  function textoBotao() {
    if (carregandoMais) return 'Carregando…'
    if (erroCarregarMais) return 'Tentar de novo'
    return 'Carregar mais'
  }

  return (
    <div className={styles.rodapeLista}>
      <p className={styles.mostrando} role="status">
        Mostrando {mostrando} de {total}
      </p>

      {erroCarregarMais && <AvisoErro>{mensagemErroCarregarMais}</AvisoErro>}

      {temMais && (
        <Button variant="outline" onClick={onCarregarMais} disabled={carregandoMais || desabilitado}>
          {textoBotao()}
        </Button>
      )}
    </div>
  )
}
