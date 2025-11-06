/** @type {import('jest').Config} */
module.exports = {
  testEnvironment: "jsdom",
  setupFilesAfterEnv: ["<rootDir>/jest.setup.js"],
  setupFiles: ["<rootDir>/jest.env.setup.js"],
  moduleNameMapper: {
    "\\.(svg|png|jpg|jpeg|gif|webp|ico)$": "jest-transform-stub",
    "\\.(css|less|scss|sass)$": "identity-obj-proxy",
    "^/(.*)$": "<rootDir>/public/$1",
    "^(\\.{1,2}/.*)\\.js$": "$1",
  },
  transform: {
    "^.+\\.tsx?$": "<rootDir>/jest-transform.cjs",
    "^.+\\.js$": ["babel-jest", { configFile: "./babel.config.cjs" }],
  },
  testMatch: [
    "**/__tests__/**/*.test.{ts,tsx,js}",
    "**/?(*.)+(spec|test).{ts,tsx,js}",
  ],
  collectCoverageFrom: [
    "src/**/*.{ts,tsx}",
    "!src/**/*.d.ts",
    "!src/**/__tests__/**",
  ],
};
