import { execSync } from 'node:child_process';
import { consola } from 'consola';

const loadEnvVars = async () => {
  process.env.BT_API_URL = execSync('terraform output -raw bt_api_url', {
    encoding: 'utf8',
  }).trim();

  process.env.BROWSER_APPLICATION_KEY = execSync(
    'terraform output -raw browser_application_key',
    { encoding: 'utf8' },
  ).trim();

  process.env.PLAIN_REACTOR_ID = execSync(
    'terraform output -raw plain_reactor_id',
    { encoding: 'utf8' },
  ).trim();

  process.env.EVERNOTE_REACTOR_ID = execSync(
    'terraform output -raw evernote_reactor_id',
    { encoding: 'utf8' },
  ).trim();

  consola.debug('Loaded env vars');

  if (!process.env.TOKEN_ID) {
    process.env.TOKEN_ID = await consola.prompt('Please enter a token ID: ');
  }
};

export { loadEnvVars };
