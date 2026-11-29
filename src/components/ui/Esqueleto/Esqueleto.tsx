import type { CSSProperties, ReactNode } from 'react'
import { cn } from '../../../lib/utils'
import styles from './Esqueleto.module.scss'

type EsqueletoProps = {
  className?: string
  largura?: CSSProperties['width']
  altura?: CSSProperties['height']
  redondo?: boolean
}

// Bloco cinza no lugar de um texto, número ou imagem que ainda está carregando
export function Esqueleto({ className, largura, altura, redondo = false }: EsqueletoProps) {
  return (
    <span
      className={cn(styles.bloco, redondo && styles.redondo, className)}
      style={{ width: largura, height: altura }}
    />
  )
}

type AreaCarregandoProps = {
  // Lido pelo leitor de tela no lugar dos blocos
  rotulo: string
  children: ReactNode
  className?: string
}

// Agrupa os blocos: um único aviso de carregamento para o leitor de tela
export function AreaCarregando({ rotulo, children, className }: AreaCarregandoProps) {
  return (
    <div role="status">
      <span className={styles.somenteLeitor}>{rotulo}</span>
      <div aria-hidden="true" className={className}>
        {children}
      </div>
    </div>
  )
}

// Card com o mesmo contorno dos cards de conteúdo
export function CartaoEsqueleto({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn(styles.cartao, className)}>{children}</div>
}

type EsqueletoListaProps = {
  rotulo: string
  quantidade?: number
}

// Lista de itens (imagem, nome, detalhe e ação) enquanto carrega, ex.: favoritos
export function EsqueletoLista({ rotulo, quantidade = 3 }: EsqueletoListaProps) {
  return (
    <AreaCarregando rotulo={rotulo} className={styles.lista}>
      {Array.from({ length: quantidade }, (_, indice) => (
        <CartaoEsqueleto key={indice} className={styles.item}>
          <Esqueleto className={styles.itemImagem} />
          <div className={styles.itemTextos}>
            <Esqueleto largura="60%" altura="1rem" />
            <Esqueleto largura="35%" altura="0.875rem" />
          </div>
          <Esqueleto className={styles.itemAcao} altura="2.5rem" />
        </CartaoEsqueleto>
      ))}
    </AreaCarregando>
  )
}
