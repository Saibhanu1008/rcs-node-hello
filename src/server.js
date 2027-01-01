const express = require("express");
const app = express();
const port = process.env.PORT || 3000;
app.get("/", (_req, res) => res.json({ message: "Hello from RCS E-Transfer!", service: "rcs-node-hello", status: "ok" }));
app.get("/health", (_req, res) => res.status(200).json({ status: "healthy" }));
app.listen(port, "0.0.0.0", () => console.log("Listening on " + port));
