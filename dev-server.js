import express from "express";

const app = express();
app.get("/api/ping", (_req, res) => res.json({ ok: true, ts: Date.now() }));

// Export app for testing
export { app };

// Start server if run directly (not imported)
// Check if this file is being executed directly by comparing process.argv[1]
const isMainModule =
  process.argv[1] &&
  process.argv[1].endsWith("dev-server.js") &&
  !process.env.JEST_WORKER_ID;

if (isMainModule) {
  app.listen(3000, () => console.log("API on :3000"));
}
