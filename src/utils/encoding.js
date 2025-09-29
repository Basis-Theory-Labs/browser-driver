/**
 * Stringifies and encodes to base64 to match Fetch.fulfillRequest body expected format
 * @param data the object to stringify and encode
 * @returns {string}
 */
const toJsonBase64 = (data) =>
  Buffer.from(JSON.stringify(data)).toString('base64');

export { toJsonBase64 };
