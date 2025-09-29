import { invokeReactor } from '../utils/index.js';
import * as querystring from 'node:querystring';
import { consola } from 'consola';

export default {
  match: ({ url, method }) => {
    return (
      method === 'POST' &&
      url.startsWith('https://api.stripe.com/v1/setup_intents/seti_') &&
      url.endsWith('/confirm')
    );
  },
  handle: async (request) => {
    const data = request.postData
      .replace(
        /payment_method_data\[card]\[number]=.+?&/g,
        `payment_method_data[card][number]={{ token: ${process.env.TOKEN_ID} | json: "$.data.number" }}&`,
      )
      .replace(
        /payment_method_data\[card]\[exp_month]=.+?&/g,
        `payment_method_data[card][exp_month]={{ token: ${process.env.TOKEN_ID} | json: "$.data" | card_exp: "MM" }}&`,
      )
      .replace(
        /payment_method_data\[card]\[exp_year]=.+?&/g,
        `payment_method_data[card][exp_year]={{ token: ${process.env.TOKEN_ID} | json: "$.data" | card_exp: "YYYY" }}&`,
      )
      .replace(
        /payment_method_data\[card]\[cvc]=.+?&/g,
        `payment_method_data[card][cvc]={{ token: ${process.env.TOKEN_ID} | json: "$.data.cvc" }}&`,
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
