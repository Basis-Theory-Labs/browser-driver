import { invokeReactor, toJsonBase64 } from '../utils/index.js';
import { consola } from 'consola';

export default {
  match: ({ url, method }) => {
    if (
      url === 'https://www.evernote.com/billy/api/consumer/creditcard' &&
      ['POST', 'PUT'].includes(method)
    ) {
      consola.log('Evernote credit card request matched');
      return true;
    }
    return false;
  },
  handle: async (request) => {
    const data = JSON.parse(request.postData);

    const { status, headers, body } = await invokeReactor({
      reactorId: process.env.EVERNOTE_REACTOR_ID,
      args: {
        request: {
          url: request.url,
          method: request.method,
          headers: request.headers,
          data: {
            ...data,
            token: `{{ token: ${process.env.TOKEN_ID} }}`,
          },
        },
      },
    });

    return {
      status,
      headers,
      body: JSON.stringify(body),
    };
  },
};
