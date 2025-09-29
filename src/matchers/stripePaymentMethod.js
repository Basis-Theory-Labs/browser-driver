import { invokeReactor } from '../utils/index.js';
import * as querystring from 'node:querystring';
import { consola } from 'consola';

export default {
  match: ({ url, method }) => {
    return (
      method === 'POST' && url === 'https://api.stripe.com/v1/payment_methods'
    );
  },
  handle: async (request) => {
    const data = request.postData
      .replace(
        /card\[number]=.+?&/g,
        `card[number]={{ token: ${process.env.TOKEN_ID} | json: "$.data.number" }}&`,
      )
      .replace(
        /card\[exp_month]=.+?&/g,
        `card[exp_month]={{ token: ${process.env.TOKEN_ID} | json: "$.data" | card_exp: "MM" }}&`,
      )
      .replace(
        /card\[exp_year]=.+?&/g,
        `card[exp_year]={{ token: ${process.env.TOKEN_ID} | json: "$.data" | card_exp: "YYYY" }}&`,
      )
      .replace(
        /card\[cvc]=.+?&/g,
        `card[cvc]={{ token: ${process.env.TOKEN_ID} | json: "$.data.cvc" }}&`,
      );

    consola.debug(data);

    const { status, headers, body } = await invokeReactor({
      reactorId: process.env.PLAIN_REACTOR_ID,
      args: {
        request: {
          url: request.url,
          method: request.method,
          headers: request.headers,
          data,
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
