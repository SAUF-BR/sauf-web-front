export type Opcao<T extends string> = { valor: T; rotulo: string }

export type ChipFiltro = { id: string; rotulo: string; remover: () => void }
