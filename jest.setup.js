require("@testing-library/jest-dom");

// Polyfill fetch for Jest tests (Node.js 18+ has fetch, but jsdom environment doesn't expose it)
if (typeof globalThis.fetch === "undefined") {
  const fetch = require("node-fetch");
  globalThis.fetch = fetch;
  globalThis.Headers = fetch.Headers;
  globalThis.Request = fetch.Request;
  globalThis.Response = fetch.Response;
}
