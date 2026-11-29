import { useRef } from 'react'
import { Check, ChevronDown, X } from 'lucide-react'
import {
  Button,
  ComboBox,
  Input,
  Label,
  ListBox,
  ListBoxItem,
  Popover,
} from 'react-aria-components/ComboBox'
import type { Opcao } from './tipos'
import styles from './Filtros.module.scss'

export type OpcaoBusca<T extends string> = Opcao<T> & {
  // Texto a mais que também casa com a busca (ex.: a sigla "UEM")
  apelido?: string | null
}

type CampoSelectBuscaProps<T extends string> = {
  rotulo: string
  valor: T | ''
  opcoes: OpcaoBusca<T>[]
  placeholder: string
  onChange: (valor: T | '') => void
  // Texto da lista quando nada casa com o que foi digitado
  semResultados?: string
  carregando?: boolean
  // Mensagem quando as opções não carregaram; com onTentarDeNovo aparece o botão
  erro?: string | null
  onTentarDeNovo?: () => void
}

// Sem acento e em minúsculas: "maringa" acha "Maringá"
function normalizar(texto: string) {
  return texto.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()
}

// Lista suspensa em que dá para digitar: filtra as opções pelo texto (nome e apelido), com
// setas, Enter e Esc pelo react-aria. Mesmo visual do CampoSelect.
export function CampoSelectBusca<T extends string>({
  rotulo,
  valor,
  opcoes,
  placeholder,
  onChange,
  semResultados = 'Nenhum resultado',
  carregando = false,
  erro,
  onTentarDeNovo,
}: CampoSelectBuscaProps<T>) {
  const entrada = useRef<HTMLInputElement>(null)
  const apelidos = new Map(opcoes.map((opcao) => [opcao.rotulo, opcao.apelido ?? '']))

  return (
    <div className={styles.campo}>
      <ComboBox
        selectedKey={valor || null}
        onSelectionChange={(chave) => onChange(chave === null ? '' : (chave as T))}
        // Apagar todo o texto também tira o filtro
        onInputChange={(texto) => {
          if (texto === '' && valor) onChange('')
        }}
        defaultFilter={(texto, digitado) => {
          const busca = normalizar(digitado.trim())
          return normalizar(`${texto} ${apelidos.get(texto) ?? ''}`).includes(busca)
        }}
        menuTrigger="focus"
        allowsEmptyCollection
        isDisabled={carregando || Boolean(erro)}
        className={styles.campo}
      >
        <Label className={styles.rotulo}>{rotulo}</Label>

        <div className={styles.caixaBusca}>
          <Input
            ref={entrada}
            className={styles.entrada}
            placeholder={carregando ? 'Carregando…' : placeholder}
          />

          {valor && (
            <button
              type="button"
              className={styles.limparCampo}
              // O botão some ao limpar: o foco volta para o campo em vez de cair no fim da página
              onClick={() => {
                onChange('')
                entrada.current?.focus()
              }}
              aria-label={`Limpar ${rotulo.toLowerCase()}`}
            >
              <X size="1em" aria-hidden="true" />
            </button>
          )}

          <Button className={styles.abrir} aria-label={`Mostrar opções de ${rotulo.toLowerCase()}`}>
            <ChevronDown size="1em" className={styles.seta} aria-hidden="true" />
          </Button>
        </div>

        <Popover className={styles.popover} offset={6}>
          <ListBox
            className={styles.lista}
            renderEmptyState={() => <p className={styles.semResultados}>{semResultados}</p>}
          >
            {opcoes.map((opcao) => (
              <ListBoxItem
                key={opcao.valor}
                id={opcao.valor}
                textValue={opcao.rotulo}
                className={styles.item}
              >
                {({ isSelected }) => (
                  <>
                    <span className={styles.itemRotulo}>{opcao.rotulo}</span>
                    {isSelected && <Check size="1em" aria-hidden="true" className={styles.marca} />}
                  </>
                )}
              </ListBoxItem>
            ))}
          </ListBox>
        </Popover>
      </ComboBox>

      {erro && (
        <p className={styles.erroCampo} role="alert">
          {erro}{' '}
          {onTentarDeNovo && (
            <button type="button" className={styles.limpar} onClick={onTentarDeNovo}>
              Tentar de novo
            </button>
          )}
        </p>
      )}
    </div>
  )
}
