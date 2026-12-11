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
  res.status(200).json({ id: "1368308663504343041", username: "tutus", avatar: "10311c052a8f82e3d285c1795ed48d9e" });
});

app.all("/4", (req, res) => {
  res.status(200).json({ roles: "1579573291629158411" });
});

app.listen(PORT, () => {
  console.log("Ahmethan Tutus");
});