import { invokeReactor, toJsonBase64 } from '../utils/index.js';

export default {
  match: ({ url, method }) => {
    return (
      url === 'https://ppmcc.dlocal.com/cvault/credit-card/temporal' &&
      method === 'POST'
    );
  },
  handle: async (request) => {
    const data = JSON.parse(request.postData);

    const { status, headers, body } = await invokeReactor({
      reactorId: process.env.PLAIN_REACTOR_ID,
      args: {
        request: {
          url: request.url,
          method: request.method,
          headers: request.headers,
          data: {
            ...data,
            pan: `{{ token: ${process.env.TOKEN_ID} | json: "$.data.number" }}`,
            expiration_month: `{{ token: ${process.env.TOKEN_ID} | json: "$.data.expiration_month" }}`,
            expiration_year: `{{ token: ${process.env.TOKEN_ID} | json: "$.data.expiration_year" }}`,
            cvv: `{{ token: ${process.env.TOKEN_ID} | json: "$.data.cvc" }}`,
            holder_name: `{{ token: ${process.env.TOKEN_ID} | json: "$.metadata.holderName" }}`,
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
