import { Navigate, Outlet } from 'react-router-dom'
import { ConferindoAcesso } from './ConferindoAcesso'
import { ROTAS } from './paths'

/**
 * Protege rotas que exigem assinatura ativa (Basic ou Plus; o Free não libera).
 * Quem não assina (ou não entrou) é levado ao paywall de Simulados.
 */
export function SubscriberRoute() {
  return (
    <ConferindoAcesso>
      {({ ativa }) => (ativa ? <Outlet /> : <Navigate to={ROTAS.simuladosPaywall} replace />)}
    </ConferindoAcesso>
  )
}
