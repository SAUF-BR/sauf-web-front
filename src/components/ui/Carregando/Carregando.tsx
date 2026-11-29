import styles from './Carregando.module.scss'

type CarregandoProps = {
  mensagem?: string
  // 'compacto' cabe dentro de um card ou seção; o padrão ocupa a área da página
  compacto?: boolean
  // Só aparece depois de um instante: respostas rápidas não fazem a tela piscar.
  // O espaço fica reservado desde o início, sem a página pular.
  atraso?: boolean
  className?: string
}

export function Carregando({
  mensagem = 'Carregando…',
  compacto = false,
  atraso = false,
  className,
}: CarregandoProps) {
  const classes = [
    styles.carregando,
    compacto ? styles.compacto : '',
    atraso ? styles.atraso : '',
    className ?? '',
  ].join(' ')

  return (
    <div role="status" className={classes}>
      <span className={styles.circulo} aria-hidden="true" />
      <span className={styles.mensagem}>{mensagem}</span>
    </div>
  )
}
