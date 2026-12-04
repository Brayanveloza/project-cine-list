import { NavLink } from 'react-router-dom';
import '../styles/header.css';
import { useCurrentUser } from '../hooks/useCurrentUser';
import Avatar from './Avatar';

const getLinkClass = ({ isActive }: { isActive: boolean }) =>
  isActive ? 'header__link header__link_active' : 'header__link';

const getProfileClass = ({ isActive }: { isActive: boolean }) =>
  isActive ? 'header__profile header__profile_active' : 'header__profile';

function Header() {
  const { currentUser, signOut } = useCurrentUser();

  return (
    <header className="header">
      <NavLink to="/" className="header__logo">
        Cine List
      </NavLink>
      <nav className="header__nav">
        <NavLink to="/" end className={getLinkClass}>
          Explorar
        </NavLink>
        {currentUser && (
          <NavLink to="/my-list" className={getLinkClass}>
            Mi lista
          </NavLink>
        )}
        <NavLink to="/about" className={getLinkClass}>
          Sobre el autor
        </NavLink>
        {currentUser ? (
          <>
            <NavLink
              to="/profile"
              className={getProfileClass}
              aria-label="Mi perfil"
              title={currentUser.name}
            >
              <Avatar className="header__avatar" src={currentUser.avatar} alt="" />
            </NavLink>
            <button className="header__button" type="button" onClick={() => signOut()}>
              Salir
            </button>
          </>
        ) : (
          <>
            <NavLink to="/signin" className={getLinkClass}>
              Iniciar sesión
            </NavLink>
            <NavLink to="/signup" className="header__signup">
              Registrarse
            </NavLink>
          </>
        )}
      </nav>
    </header>
  );
}

export default Header;