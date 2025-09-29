const axios = require('axios');
const adyenEncrypt = require('node-adyen-encrypt');
// const { HttpsProxyAgent } = require('https-proxy-agent');

const encrypt = (encryptionKey, token) => {
  const cseInstance = adyenEncrypt(25).createEncryption(encryptionKey, {});

  const {
    data: { number, expiration_month, expiration_year, cvc },
    metadata: { holderName },
  } = token;

  const cardData = {
    number,
    expiryMonth: String(expiration_month),
    expiryYear: String(expiration_year),
    cvc,
    generationtime: new Date().toISOString(),
    holderName,
  };
  cseInstance.validate(cardData);
  return cseInstance.encrypt(cardData);
};

module.exports = async function (req) {
  const {
    configuration: { EVERNOTE_ENCRYPTION_KEY },
    args: {
      // proxy: { uri },
      request: {
        url,
        method,
        headers,
        data: { token, ...data },
      },
    },
  } = req;

  const encryptedCreditCard = encrypt(EVERNOTE_ENCRYPTION_KEY, token);

  // only use this if you are using a residential proxy or similar
  // const httpsAgent = new HttpsProxyAgent(uri);

  const res = await axios({
    method,
    url,
    headers,
    data: {
      ...data,
      encryptedCreditCard,
    },
    // httpsAgent,
    // withCredentials: true,
    validateStatus: () => true,
  });

  return {
    raw: {
      status: res.status,
      headers: res.headers,
      data: res.data,
    },
  };
};
