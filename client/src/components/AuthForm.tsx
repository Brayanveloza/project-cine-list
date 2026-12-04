import { useState } from 'react';
import type { ChangeEvent, FormEvent, ReactNode } from 'react';
import '../styles/auth.css';
import { MESSAGES, PASSWORD_MAX_LENGTH, PASSWORD_MIN_LENGTH } from '../config/constants';

export interface AuthFormValues {
  email: string;
  password: string;
  name: string;
}

interface AuthFormProps {
  title: string;
  submitLabel: string;
  isSignUp?: boolean;
  onSubmit: (values: AuthFormValues) => Promise<void>;
  footer: ReactNode;
}

function AuthForm({ title, submitLabel, isSignUp = false, onSubmit, footer }: AuthFormProps) {
  const [values, setValues] = useState<AuthFormValues>({ email: '', password: '', name: '' });
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange =
    (field: keyof AuthFormValues) => (event: ChangeEvent<HTMLInputElement>) => {
      setValues((previous) => ({ ...previous, [field]: event.target.value }));
    };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setIsSubmitting(true);
    try {
      await onSubmit({
        email: values.email.trim(),
        password: values.password,
        name: values.name.trim(),
      });
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : MESSAGES.SERVER_ERROR);
      setIsSubmitting(false);
    }
  };

  return (
    <section className="auth">
      <h1 className="auth__title">{title}</h1>
      <form className="form" onSubmit={handleSubmit}>
        {isSignUp && (
          <>
            <label className="visually-hidden" htmlFor="auth-name">
              Nombre
            </label>
            <input
              id="auth-name"
              className="form__input"
              type="text"
              placeholder="Nombre (obligatorio)"
              autoComplete="name"
              minLength={2}
              maxLength={40}
              value={values.name}
              onChange={handleChange('name')}
              required
            />
          </>
        )}

        <label className="visually-hidden" htmlFor="auth-email">
          Correo electrónico
        </label>
        <input
          id="auth-email"
          className="form__input"
          type="email"
          placeholder="Correo electrónico"
          autoComplete="email"
          value={values.email}
          onChange={handleChange('email')}
          required
        />

        <label className="visually-hidden" htmlFor="auth-password">
          Contraseña
        </label>
        <input
          id="auth-password"
          className="form__input"
          type="password"
          placeholder={isSignUp ? `Contraseña (mínimo ${PASSWORD_MIN_LENGTH} caracteres)` : 'Contraseña'}
          autoComplete={isSignUp ? 'new-password' : 'current-password'}
          minLength={isSignUp ? PASSWORD_MIN_LENGTH : undefined}
          maxLength={PASSWORD_MAX_LENGTH}
          value={values.password}
          onChange={handleChange('password')}
          required
        />

        {error && (
          <p className="form__error" role="alert">
            {error}
          </p>
        )}

        <button className="button" type="submit" disabled={isSubmitting}>
          {isSubmitting ? MESSAGES.LOADING : submitLabel}
        </button>
      </form>
      <p className="auth__footer">{footer}</p>
    </section>
  );
}

export default AuthForm;