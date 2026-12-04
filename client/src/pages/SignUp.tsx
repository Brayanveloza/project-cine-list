import { Link, Navigate, useLocation } from 'react-router-dom';
import AuthForm from '../components/AuthForm';
import Loader from '../components/Loader';
import { useCurrentUser } from '../hooks/useCurrentUser';

function SignUp() {
  const { currentUser, isCheckingSession, signUp } = useCurrentUser();
  const location = useLocation();
  const redirectTo = (location.state as { from?: string } | null)?.from ?? '/';

  if (isCheckingSession) return <Loader />;
  if (currentUser) return <Navigate to={redirectTo} replace />;

  return (
    <AuthForm
      title="Crear cuenta"
      submitLabel="Registrarme"
      isSignUp
      onSubmit={({ email, password, name }) => signUp(email, password, name)}
      footer={
        <>
          ¿Ya tienes cuenta?{' '}
          <Link className="auth__link" to="/signin" state={location.state}>
            Inicia sesión
          </Link>
        </>
      }
    />
  );
}

export default SignUp;