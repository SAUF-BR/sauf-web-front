import { useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { Heart, LogIn, LogOut, Menu, UserRound, UserPlus, X } from 'lucide-react'
import { Dialog, Heading, Modal, ModalOverlay } from 'react-aria-components/Modal'
import { useSair, useUsuarioAtual } from '../../../features/auth'
import { ROTAS } from '../../../routes/paths'
import { Logo } from '../../logo/Logo'
import { ITENS_NAVEGACAO } from './navegacao'
import styles from './MenuMobile.module.scss'

// Abaixo de 1024px a lista do header some: o botão abre um painel lateral com os mesmos itens
// (ITENS_NAVEGACAO) e os atalhos da conta. Foco preso, Esc e clique fora fecham e o foco volta
// ao botão (react-aria). Fica aberto só na página em que foi aberto: escolher um item ou voltar
// pelo navegador fecha o painel.
export function MenuMobile() {
  const { pathname, search } = useLocation()
  const pagina = pathname + search
  const [abertoEm, setAbertoEm] = useState<string | null>(null)
  const aberto = abertoEm === pagina
  const setAberto = (valor: boolean) => setAbertoEm(valor ? pagina : null)
  const { data: usuario } = useUsuarioAtual()
  const navigate = useNavigate()
  const fechar = () => setAberto(false)
  const sair = useSair({
    onSuccess: () => {
      fechar()
      navigate(ROTAS.inicio)
    },
  })

  return (
    <>
      <button
        type="button"
        className={styles.botao}
        aria-label="Abrir menu"
        aria-expanded={aberto}
        aria-haspopup="dialog"
        onClick={() => setAberto(true)}
      >
        <Menu size="1em" aria-hidden="true" />
      </button>

      <ModalOverlay isOpen={aberto} onOpenChange={setAberto} isDismissable className={styles.overlay}>
        <Modal className={styles.painel}>
          <Dialog className={styles.dialog}>
            <div className={styles.topo}>
              <Link to={ROTAS.inicio} onClick={fechar} className={styles.logo} aria-label="SAUF.BR — página inicial">
                <Logo variant="clara" />
              </Link>
              <button type="button" className={styles.fechar} onClick={fechar} aria-label="Fechar menu">
                <X size="1em" aria-hidden="true" />
              </button>
            </div>

            <Heading slot="title" className={styles.oculto}>
              Menu
            </Heading>

            <nav aria-label="Navegação principal" className={styles.secao}>
              <ul className={styles.lista}>
                {ITENS_NAVEGACAO.map((item) => (
                  <li key={item.para}>
                    <NavLink
                      to={item.para}
                      end={item.exato}
                      onClick={fechar}
                      className={({ isActive }) => `${styles.item} ${isActive ? styles.ativo : ''}`}
                    >
                      {item.rotulo}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>

            <div className={`${styles.secao} ${styles.conta}`}>
              {usuario ? (
                <ul className={styles.lista} aria-label="Sua conta">
                  <li>
                    <NavLink
                      to={ROTAS.favoritos}
                      onClick={fechar}
                      className={({ isActive }) => `${styles.item} ${isActive ? styles.ativo : ''}`}
                    >
                      <Heart size="1em" aria-hidden="true" className={styles.icone} />
                      Favoritos
                    </NavLink>
                  </li>
                  <li>
                    <NavLink
                      to={ROTAS.perfil}
                      onClick={fechar}
                      className={({ isActive }) => `${styles.item} ${isActive ? styles.ativo : ''}`}
                    >
                      <UserRound size="1em" aria-hidden="true" className={styles.icone} />
                      Meu perfil
                    </NavLink>
                  </li>
                  <li>
                    <button
                      type="button"
                      className={styles.item}
                      onClick={() => sair.mutate()}
                      disabled={sair.isPending}
                    >
                      <LogOut size="1em" aria-hidden="true" className={styles.icone} />
                      {sair.isPending ? 'Saindo…' : 'Sair'}
                    </button>
                  </li>
                </ul>
              ) : (
                <ul className={styles.lista} aria-label="Sua conta">
                  <li>
                    <Link to={ROTAS.login} onClick={fechar} className={styles.item}>
                      <LogIn size="1em" aria-hidden="true" className={styles.icone} />
                      Entrar
                    </Link>
                  </li>
                  <li>
                    <Link to={ROTAS.cadastro} onClick={fechar} className={styles.item}>
                      <UserPlus size="1em" aria-hidden="true" className={styles.icone} />
                      Criar conta
                    </Link>
                  </li>
                </ul>
              )}
            </div>
          </Dialog>
        </Modal>
      </ModalOverlay>
    </>
  )
}
