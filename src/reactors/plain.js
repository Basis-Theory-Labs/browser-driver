const axios = require('axios');
// const { HttpsProxyAgent } = require('https-proxy-agent');

module.exports = async function (req) {
  const {
    args: {
      // proxy: { uri },
      request: { url, method, headers, data },
    },
  } = req;

  // only use this if you are using a residential proxy or similar
  // const httpsAgent = new HttpsProxyAgent(uri);

  const res = await axios({
    method,
    url,
    headers,
    data,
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
