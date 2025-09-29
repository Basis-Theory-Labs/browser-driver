import axios from 'axios';
import { consola } from 'consola';

const invokeReactor = async ({ reactorId, args }) => {
  consola.debug(`Invoking reactor ${reactorId} with args`, args);

  const {
    data: { raw: response },
    headers,
  } = await axios({
    baseURL: process.env.BT_API_URL,
    method: 'POST',
    url: `/reactors/${reactorId}/react`,
    headers: {
      'BT-API-KEY': process.env.BROWSER_APPLICATION_KEY,
    },
    data: {
      args,
    },
  });

  consola.debug('Reactor response headers', headers);

  return {
    status: response.status,
    headers: response.headers,
    body: response.data,
  };
};

export { invokeReactor };
