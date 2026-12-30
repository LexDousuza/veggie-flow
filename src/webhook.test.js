import { esc } from "./App";

const mockInsert = jest.fn();
jest.mock("@supabase/supabase-js", () => ({
  createClient: () => ({
    from: () => ({ select: async () => ({ data: [] }), insert: (rows) => mockInsert(rows) }),
    auth: { onAuthStateChange() {}, getSession: async () => ({ data: {} }) },
  }),
}));

test("printed text can't become markup", () => {
  expect(esc(`<img src=x onerror="a()">&'`)).not.toMatch(/[<>"']/);
  expect(esc(null)).toBe("");
});

// Runs the webhook with a signed request and a stubbed AI reply; returns what it sent back.
async function send(aiReply) {
  process.env.TWILIO_AUTH_TOKEN = "test-token";
  const handler = require("../api/whatsapp-webhook");
  const crypto = require("crypto");
  const raw = "Body=Broccoli+2kg&From=whatsapp%3A%2B10000000000";
  const signature = crypto.createHmac("sha1", "test-token")
    .update("https://x.test/hookBodyBroccoli 2kgFromwhatsapp:+10000000000").digest("base64");
  const req = {
    method: "POST", url: "/hook",
    headers: { host: "x.test", "x-twilio-signature": signature },
    on(event, cb) { if (event === "data") cb(raw); if (event === "end") cb(); },
  };
  let sent = "";
  const res = { setHeader() {}, status() { return this; }, send(v) { sent = v; } };
  global.fetch = async () => aiReply;
  await handler(req, res);
  return sent;
}
const reply = (items) => ({ ok: true, json: async () => ({ choices: [{ message: { content: JSON.stringify({ items }) } }] }) });

beforeEach(() => {
  mockInsert.mockReset();
  mockInsert.mockResolvedValue({ error: null });
  jest.spyOn(console, "error").mockImplementation(() => {});
});

test("a failed or empty AI reply saves no order", async () => {
  expect(await send({ ok: false, status: 429, text: async () => "rate limit" })).toMatch(/Couldn't process/);
  expect(await send(reply([]))).toMatch(/No order created/);
  expect(mockInsert).not.toHaveBeenCalled();
});

test("a readable order is saved", async () => {
  expect(await send(reply([{ name: "Broccoli", qty: 2, unit: "kg" }]))).toMatch(/created/);
  expect(mockInsert).toHaveBeenCalledTimes(1);
});
