import { useEffect, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ROTAS } from '../../routes/paths'
import { CREDITOS_IMAGENS } from './creditosImagens'
import styles from './index.module.scss'

function Externo({ url, children }: { url: string; children: ReactNode }) {
  return (
    <a href={url} target="_blank" rel="noopener noreferrer" className={styles.link}>
      {children}
      <span className={styles.somenteLeitor}> (abre em nova aba)</span>
    </a>
  )
}

export default function Creditos() {
  useEffect(() => {
    const anterior = document.title
    document.title = 'Fontes e créditos | SAUF'
    return () => {
      document.title = anterior
    }
  }, [])

  return (
    <main className={styles.pagina}>
      <div className={styles.conteudo}>
        <Link to={ROTAS.inicio} className={styles.voltar}>
          Voltar ao início
        </Link>
        <h1 className={styles.titulo}>Fontes e créditos</h1>
        <p className={styles.intro}>
          O SAUF-BR é um projeto acadêmico, feito como trabalho de conclusão de curso. Os direitos
          sobre as questões e os textos pertencem aos seus titulares, como o INEP e os autores dos
          textos citados nas provas.
        </p>

        <section className={styles.secao} aria-labelledby="creditos-questoes">
          <h2 id="creditos-questoes">Questões do ENEM</h2>
          <ul>
            <li>
              As provas de 2022, 2023 e 2024 são do INEP. O texto das questões vem do dataset{' '}
              <Externo url="https://huggingface.co/datasets/maritaca-ai/enem">maritaca-ai/enem</Externo>,
              com licença{' '}
              <Externo url="https://www.apache.org/licenses/LICENSE-2.0">Apache-2.0</Externo>.
            </li>
            <li>
              Modificamos o conteúdo do dataset: separamos texto-base e comando, mudamos a formatação
              e associamos as figuras. As questões podem conter erros de conversão; a prova oficial é
              a do INEP.
            </li>
            <li>
              O gabarito oficial, a área, a habilidade e a dificuldade (TRI) vêm dos{' '}
              <Externo url="https://www.gov.br/inep/pt-br/acesso-a-informacao/dados-abertos/microdados/enem">
                microdados do ENEM (INEP)
              </Externo>
              .
            </li>
            <li>
              Os arquivos das figuras foram obtidos do repositório{' '}
              <Externo url="https://github.com/piresramon/gpt-4-enem">piresramon/gpt-4-enem</Externo>:
              Copyright (c) 2023 Ramon Pires,{' '}
              <Externo url="https://github.com/piresramon/gpt-4-enem/blob/main/LICENSE">licença MIT</Externo>.
            </li>
          </ul>
          <p>Artigos que o dataset pede para citar:</p>
          <ul>
            <li>
              Ramon Pires, Thales Sales Almeida, Hugo Abonizio e Rodrigo Nogueira.{' '}
              <Externo url="https://arxiv.org/abs/2311.14169">
                Evaluating GPT-4&apos;s Vision Capabilities on Brazilian University Admission Exams
              </Externo>{' '}
              (2023).
            </li>
            <li>
              Desnes Nunes, Ricardo Primi, Ramon Pires, Roberto Lotufo e Rodrigo Nogueira.{' '}
              <Externo url="https://arxiv.org/abs/2303.17003">
                Evaluating GPT-3.5 and GPT-4 Models on Brazilian University Admission Exams
              </Externo>{' '}
              (2023).
            </li>
          </ul>
        </section>

        <section className={styles.secao} aria-labelledby="creditos-dados">
          <h2 id="creditos-dados">Universidades, cursos e prazos</h2>
          <ul>
            <li>
              Textos, duração e turnos dos cursos: sites oficiais das universidades. A página do
              curso traz a data da coleta.
            </li>
            <li>
              Vagas, gratuidade e dados das instituições:{' '}
              <Externo url="https://www.gov.br/inep/pt-br/acesso-a-informacao/dados-abertos/microdados/censo-da-educacao-superior">
                Censo da Educação Superior (INEP)
              </Externo>
              .
            </li>
            <li>
              Nota MEC da instituição:{' '}
              <Externo url="https://www.gov.br/inep/pt-br/acesso-a-informacao/dados-abertos/indicadores-educacionais/indicadores-de-qualidade-da-educacao-superior">
                Índice Geral de Cursos, IGC 2023 (INEP)
              </Externo>
              .
            </li>
            <li>
              Notas de corte: <Externo url="https://www.gov.br/mec/pt-br/sisu/documentos">Sisu (MEC)</Externo>,
              ampla concorrência.
            </li>
            <li>Calendário: páginas e editais do INEP e das próprias universidades.</li>
          </ul>
        </section>

        <section className={styles.secao} aria-labelledby="creditos-imagens">
          <h2 id="creditos-imagens">Imagens</h2>
          <p>
            As imagens abaixo vêm do Wikimedia Commons. Cada uma tem autor e licença próprios, e pode
            aparecer no site redimensionada, recortada ou convertida.
          </p>
          <ul>
            {CREDITOS_IMAGENS.map((credito) => (
              <li key={credito.imagem}>
                <Externo url={credito.fonteUrl}>{credito.imagem}</Externo>: {credito.autor},{' '}
                {credito.licencaUrl ? (
                  <Externo url={credito.licencaUrl}>{credito.licenca}</Externo>
                ) : (
                  credito.licenca
                )}
                .
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  )
}
