import { Link, Navigate, useLocation } from 'react-router-dom';
import AuthForm from '../components/AuthForm';
import Loader from '../components/Loader';
import { useCurrentUser } from '../hooks/useCurrentUser';

function SignIn() {
  const { currentUser, isCheckingSession, signIn } = useCurrentUser();
  const location = useLocation();
  const redirectTo = (location.state as { from?: string } | null)?.from ?? '/';

  if (isCheckingSession) return <Loader />;
  if (currentUser) return <Navigate to={redirectTo} replace />;

  return (
    <AuthForm
      title="Iniciar sesión"
      submitLabel="Iniciar sesión"
      onSubmit={({ email, password }) => signIn(email, password)}
      footer={
        <>
          ¿No tienes cuenta?{' '}
          <Link className="auth__link" to="/signup" state={location.state}>
            Regístrate
          </Link>
        </>
      }
    />
  );
}

export default SignIn;