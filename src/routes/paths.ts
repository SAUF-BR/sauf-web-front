
/**
 * Caminhos das rotas da aplicação. Use sempre estas constantes em links e
 * redirecionamentos, em vez de escrever a URL solta no componente.
 */
export const ROTAS = {
  inicio: '/',
  login: '/login',
  cadastro: '/cadastro',
  esqueciSenha: '/esqueci-senha',
  cursos: '/cursos',
  // TODO: apontar para a busca geral (cursos, universidades e formas de ingresso) quando existir
  busca: (termo: string) => `/cursos?${new URLSearchParams({ busca: termo })}`,
  cursoDetalhe: (ofertaId: string) => `/cursos/${ofertaId}`,
  universidades: '/universidades',
  universidadeDetalhe: (universidadeId: string) => `/universidades/${universidadeId}`,
  formasDeIngresso: '/formas-de-ingresso',
  calendario: '/calendario',
  testeVocacional: '/teste-vocacional',
  testeVocacionalPerguntas: '/teste-vocacional/perguntas',
  testeVocacionalResultado: '/teste-vocacional/resultado',
  simulados: '/simulados',
  simuladosPaywall: '/simulados/paywall',
  simuladosMain: '/simulados/main',
  simuladosConfiguracao: '/simulados/configuracao',
  simuladosQuestoes: (simuladoId: string) => `/simulados/${simuladoId}/questoes`,
  simuladosRevisao: (simuladoId: string) => `/simulados/${simuladoId}/revisao`,
  simuladosAcompanhamento: '/simulados/acompanhamento',
  simuladosCronometro: '/simulados/cronometro',
  simuladosRanking: '/simulados/ranking',
  favoritos: '/favoritos',
  notificacoes: '/notificacoes',
  perfil: '/perfil',
  perfilAssinatura: '/perfil/assinatura',
} as const
