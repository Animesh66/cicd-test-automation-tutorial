import { existsSync } from 'node:fs';

// On your computer the values come from .env, in the pipeline from GitHub
if (existsSync('.env')) process.loadEnvFile('.env');

function needed(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Please set ${name}. See the file .env.example`);
  return value;
}

export const testUser = {
  email: needed('TEST_USER_EMAIL'),
  password: needed('TEST_USER_PASSWORD'),
};
