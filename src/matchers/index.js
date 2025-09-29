import { consola } from 'consola';

import evernote from './evernote.js';
import dLocal from './dLocal.js';
import stripeSetupIntent from './stripeSetupIntent.js';
import stripePaymentMethod from './stripePaymentMethod.js';

const merchants = [evernote];

const processors = [dLocal, stripeSetupIntent, stripePaymentMethod];

const matchers = [...merchants, ...processors];

const puppeteerRequestHandler = async (interceptedRequest) => {
  if (interceptedRequest.isInterceptResolutionHandled()) return;

  const request = {
    url: interceptedRequest.url(),
    method: interceptedRequest.method(),
    headers: interceptedRequest.headers(),
    postData: interceptedRequest.postData(),
  };

  const matcher = matchers.find(({ match }) => match(request));

  if (!matcher) {
    return interceptedRequest.continue();
  }

  consola.start(`Request matched "${request.method} ${request.url}"`);
  consola.debug(request);

  const response = await matcher.handle(request);

  consola.success(`Response status: ${response.status}`);
  consola.debug(response);

  return interceptedRequest.respond(response);
};

export { matchers, puppeteerRequestHandler };
