import { Navigate, Outlet } from 'react-router-dom'
import { ConferindoAcesso } from './ConferindoAcesso'
import { ROTAS } from './paths'

/**
 * Inverso do SubscriberRoute: rotas só para quem ainda não tem assinatura ativa.
 * Quem já assina é levado direto à tela de Simulados.
 */
export function SemAssinaturaRoute() {
  return (
    <ConferindoAcesso>
      {({ ativa }) => (ativa ? <Navigate to={ROTAS.simulados} replace /> : <Outlet />)}
    </ConferindoAcesso>
  )
}
