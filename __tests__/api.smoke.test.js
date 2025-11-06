import { describe, it, expect, beforeAll, afterAll } from "@jest/globals";
import { app } from "../dev-server.js";

describe("API Smoke Test", () => {
  let server;
  const PORT = 3000;
  const BASE_URL = `http://localhost:${PORT}`;

  beforeAll(async () => {
    // Start the server using the app from dev-server.js
    return new Promise((resolve) => {
      server = app.listen(PORT, () => {
        console.log(`Test API server running on :${PORT}`);
        resolve();
      });
    });
  });

  afterAll(async () => {
    return new Promise((resolve) => {
      if (server) {
        server.close(() => {
          console.log("Test API server closed");
          resolve();
        });
      } else {
        resolve();
      }
    });
  });

  it("should return a ping response", async () => {
    const response = await fetch(`${BASE_URL}/api/ping`);
    expect(response.ok).toBe(true);
    expect(response.status).toBe(200);

    const data = await response.json();
    expect(data).toHaveProperty("ok");
    expect(data.ok).toBe(true);
    expect(data).toHaveProperty("ts");
    expect(typeof data.ts).toBe("number");
  });

  it("should return a valid timestamp", async () => {
    const response = await fetch(`${BASE_URL}/api/ping`);
    const data = await response.json();
    const timestamp = data.ts;

    expect(timestamp).toBeGreaterThan(0);
    expect(timestamp).toBeLessThanOrEqual(Date.now());
  });
});
