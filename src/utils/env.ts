export const getEnv = (key: string, fallback: string = ''): string => {
  return import.meta.env[key] || fallback;
};

export const isDev = (): boolean => {
  return import.meta.env.DEV;
};

export const isProd = (): boolean => {
  return import.meta.env.PROD;
};
