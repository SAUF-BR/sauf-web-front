import type { ComponentProps, ReactNode } from 'react'
import styles from './Botao.module.scss'

type ButtonProps = ComponentProps<'button'> & {
  variant?: 'primary' | 'outline'
  fullWidth?: boolean
  // Ação em andamento: desabilita o botão e mostra o indicador ao lado do texto
  carregando?: boolean
  // Texto durante a ação (ex.: "Entrando…"); sem ele, o texto normal continua
  textoCarregando?: ReactNode
}

export function Button({
  variant = 'primary',
  fullWidth = false,
  carregando = false,
  textoCarregando,
  type = 'button',
  className,
  disabled,
  children,
  ...rest
}: ButtonProps) {
  const classes = [
    styles.button,
    styles[variant],
    fullWidth ? styles.fullWidth : '',
    className ?? '',
  ].join(' ')

  return (
    <button
      type={type}
      className={classes}
      disabled={disabled || carregando}
      aria-busy={carregando || undefined}
      {...rest}
    >
      {carregando && <IndicadorBotao />}
      {carregando && textoCarregando ? textoCarregando : children}
    </button>
  )
}

// Para botões com estilo próprio: o mesmo indicador, junto com aria-busy no botão
export function IndicadorBotao() {
  return <span className={styles.indicador} aria-hidden="true" />
}
