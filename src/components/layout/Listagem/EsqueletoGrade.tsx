import { AreaCarregando, Esqueleto } from '../../ui/Esqueleto/Esqueleto'
import styles from './EsqueletoGrade.module.scss'

type EsqueletoGradeProps = {
  // Lido pelo leitor de tela (ex.: "Carregando cursos")
  rotulo: string
  quantidade?: number
}

// Cards cinzas no formato dos cards de curso e de universidade enquanto a lista carrega
export function EsqueletoGrade({ rotulo, quantidade = 6 }: EsqueletoGradeProps) {
  return (
    <AreaCarregando rotulo={rotulo} className={styles.grade}>
      {Array.from({ length: quantidade }, (_, indice) => (
        <div key={indice} className={styles.card}>
          <div className={styles.cabecalho}>
            <Esqueleto className={styles.imagem} />
            <div className={styles.info}>
              <Esqueleto largura="80%" altura="1.0625rem" />
              <Esqueleto largura="50%" altura="0.875rem" />
            </div>
          </div>
          <div className={styles.selos}>
            <Esqueleto largura="4.5rem" altura="1.5rem" redondo />
            <Esqueleto largura="5.5rem" altura="1.5rem" redondo />
          </div>
          <Esqueleto altura="2.75rem" />
          <Esqueleto altura="2.5rem" />
        </div>
      ))}
    </AreaCarregando>
  )
}
