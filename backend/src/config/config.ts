import "dotenv/config";
import { requireEnv, requireEnvNumber } from "../utils/helper";

type Config = {
  DB_HOST: string;
  DB_USER: string;
  DB_PASSWORD: string;
  DB_NAME: string;
  PORT: number;
  NODE_ENV: string;
};

export const config: Config = {
  DB_HOST: requireEnv("DB_HOST"),
  DB_USER: requireEnv("DB_USER"),
  DB_PASSWORD: process.env.DB_PASSWORD || "",
  DB_NAME: requireEnv("DB_NAME"),
  PORT: requireEnvNumber("PORT"),
  NODE_ENV: requireEnv("NODE_ENV"),
};
