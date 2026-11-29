import { Check, ChevronDown } from 'lucide-react'
import {
  Button,
  Label,
  ListBox,
  ListBoxItem,
  Popover,
  Select,
  SelectValue,
} from 'react-aria-components/Select'
import type { Opcao } from './tipos'
import styles from './Filtros.module.scss'

type CampoSelectProps<T extends string> = {
  rotulo: string
  valor: T | ''
  opcoes: Opcao<T>[]
  // Sem opção vazia (ex.: "Ordenar por"), uma das opções fica sempre escolhida
  opcaoVazia?: string
  onChange: (valor: T | '') => void
  disabled?: boolean
  // Rótulo à esquerda do valor, em uma linha (usado no "Ordenar por")
  emLinha?: boolean
}

// O react-aria não aceita chave vazia; "todas" vira esta chave e volta como ''
const Chave_vazia = '__vazia__'

// Lista suspensa no lugar do <select> nativo: mesmo visual em todo navegador, com teclado
// (setas, letras, Esc) e leitor de tela pelo react-aria
export function CampoSelect<T extends string>({
  rotulo,
  valor,
  opcoes,
  opcaoVazia,
  onChange,
  disabled,
  emLinha,
}: CampoSelectProps<T>) {
  const itens = opcaoVazia ? [{ valor: Chave_vazia, rotulo: opcaoVazia }, ...opcoes] : opcoes

  return (
    <Select
      value={valor || (opcaoVazia ? Chave_vazia : null)}
      onChange={(chave) => {
        if (chave === null) return
        onChange(chave === Chave_vazia ? '' : (chave as T))
      }}
      isDisabled={disabled}
      className={emLinha ? styles.campoEmLinha : styles.campo}
    >
      <Label className={styles.rotulo}>{rotulo}</Label>

      <Button className={styles.gatilho}>
        <SelectValue className={styles.valor} />
        <ChevronDown size="1em" className={styles.seta} aria-hidden="true" />
      </Button>

      <Popover className={styles.popover} offset={6}>
        <ListBox className={styles.lista}>
          {itens.map((item) => (
            <ListBoxItem
              key={item.valor}
              id={item.valor}
              textValue={item.rotulo}
              className={styles.item}
            >
              {({ isSelected }) => (
                <>
                  <span className={styles.itemRotulo}>{item.rotulo}</span>
                  {isSelected && <Check size="1em" aria-hidden="true" className={styles.marca} />}
                </>
              )}
            </ListBoxItem>
          ))}
        </ListBox>
      </Popover>
    </Select>
  )
}
