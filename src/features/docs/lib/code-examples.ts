import { API_URL } from '@/shared/lib/site';

export const SOCKET_EXAMPLE = `import { io } from "socket.io-client";

const socket = io("${API_URL}", { auth: { apiKey: process.env.GTCAST_API_KEY } });

socket.emit("subscribe", { streamerId, events: ["chat", "donation", "subscription"] }, (res) => {
  console.log(res); // { ok: true }
});

socket.on("exception", (error) => console.log(error.message)); // 구독이 거절되면 여기로 와요

socket.on("chat", (e) => console.log(e.nickname, e.message));
socket.on("donation", (e) => console.log(e.nickname, e.amount));
socket.on("revoked", ({ streamerId }) => console.log("허용이 끊긴 스트리머", streamerId));`;

export const SIGNATURE_EXAMPLE = `import crypto from "node:crypto";
import express from "express";

const app = express();

app.post("/gtcast", express.raw({ type: "application/json" }), (req, res) => {
  const timestamp = req.get("X-Gtcast-Timestamp");
  const expected = "sha256=" + crypto
    .createHmac("sha256", process.env.GTCAST_WEBHOOK_SECRET)
    .update(\`\${timestamp}.\${req.body}\`)
    .digest("hex");
  const given = req.get("X-Gtcast-Signature") ?? "";
  if (given.length !== expected.length || !crypto.timingSafeEqual(Buffer.from(given), Buffer.from(expected))) {
    return res.sendStatus(401);
  }
  const event = JSON.parse(req.body);
  console.log(event.type, event.nickname);
  res.sendStatus(200);
});

app.listen(3000);`;

export const CURL_EXAMPLE = `curl -H "x-api-key: $GTCAST_API_KEY" \\
  "${API_URL}/events?streamerId=1&type=donation&limit=50"`;

export const PYTHON_USER_AGENT_EXAMPLE = `headers = {"User-Agent": "my-app/1.0", "x-api-key": api_key}

# requests
requests.get("${API_URL}/streamers", headers=headers)

# python-socketio
sio.connect("${API_URL}", auth={"apiKey": api_key}, headers={"User-Agent": "my-app/1.0"})`;

export const GO_USER_AGENT_EXAMPLE = `req.Header.Set("User-Agent", "my-app/1.0")`;

export const STREAMERS_EXAMPLE = `[
  {
    "id": "1",
    "displayName": "방송 채널",
    "accounts": [{ "platform": "chzzk", "channelId": "0123456789abcdef", "channelName": "방송 채널" }],
    "events": ["chat", "donation", "subscription"],
    "grantedAt": "2026-12-23T07:00:00.000Z"
  }
]`;
