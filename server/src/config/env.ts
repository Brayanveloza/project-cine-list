import 'dotenv/config';

const getEnv = (name: string): string => {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Falta la variable de entorno ${name}`);
  }
  return value;
};

export const PORT = Number(process.env.PORT) || 3000;
export const MONGODB_URI = getEnv('MONGODB_URI');
export const JWT_SECRET = getEnv('JWT_SECRET');
export const CLIENT_ORIGIN = getEnv('CLIENT_ORIGIN');