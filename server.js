const express = require("express");
const app = express();
app.use(express.json());

let pending = null;

app.post("/send", (req, res) => {
  pending = req.body.script;
  res.json({ ok: true });
});

app.get("/poll", (req, res) => {
  res.json({ pending: !!pending, script: pending || "" });
  pending = null;
});

app.get("/", (_, res) => res.send("Relay online."));

app.listen(3000, () => console.log("Relay running."));
