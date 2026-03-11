export const requireEnv = (key: string): string => {
  const value = process.env[key];

  if (!value) {
    throw new Error(`Missing env variable: ${key}`);
  }

  return value;
};

export const requireEnvNumber = (key: string): number => {
  const value = requireEnv(key);
  const num = Number(value);

  if (isNaN(num)) {
    throw new Error(`Env ${key} must be number`);
  }

  return num;
};
