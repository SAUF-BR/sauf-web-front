import { Heart } from 'lucide-react'
import styles from './BotaoFavorito.module.scss'

type BotaoFavoritoProps = {
  ativo: boolean
  // Nome do item, usado no rótulo acessível (ex.: "Biomedicina").
  nomeItem: string
  onAlternar: () => void
  disabled?: boolean
  className?: string
  mostrarTexto?: boolean
  // O coração abre uma janela em vez de alternar na hora (ex.: escolher as universidades do curso)
  abreJanela?: boolean
}

export function BotaoFavorito({
  ativo,
  nomeItem,
  onAlternar,
  disabled,
  className,
  mostrarTexto = false,
  abreJanela = false,
}: BotaoFavoritoProps) {
  const rotulo = abreJanela
    ? `${ativo ? 'Ver favoritos de' : 'Favoritar'} ${nomeItem}: escolher as universidades`
    : ativo
      ? `Remover ${nomeItem} dos favoritos`
      : `Favoritar ${nomeItem}`

  return (
    <button
      type="button"
      aria-pressed={abreJanela ? undefined : ativo}
      aria-haspopup={abreJanela ? 'dialog' : undefined}
      aria-label={rotulo}
      className={`${styles.botao} ${ativo ? styles.ativo : ''} ${className ?? ''}`}
      onClick={onAlternar}
      disabled={disabled}
    >
      <Heart size="1em" fill={ativo ? 'currentColor' : 'none'} aria-hidden="true" />
      {mostrarTexto && (ativo ? 'Salvo' : 'Salvar nos favoritos')}
    </button>
  )
}
