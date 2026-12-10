const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.all("/1", (req, res) => {
  res.sendStatus(204);
});

app.all("/2", (req, res) => {
  res.status(200).json({ access_token: "ahmethan_tutus" });
});

app.all("/3", (req, res) => {
  res.status(200).json({ id: "1368308663504343041", username: "tutus", avatar: "90f9635101f509489c739dd78c549db4" });
});

app.all("/4", (req, res) => {
  res.status(200).json({ roles: "1575235367509172315" });
});

app.listen(PORT, () => {
  console.log("Ahmethan Tutus");
});