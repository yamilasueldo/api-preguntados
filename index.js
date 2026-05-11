const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const data = [
  {
    pregunta: "",
    respuesta: "",
    opciones: ["A", "B", "C", "D"],
  },
  {
    pregunta: "A",
    respuesta: "A",
    opciones: ["A", "B", "C", "D"],
  },
];

app.get("/api/pregunta", (req, res) => {
  const preguntaRandom = data[Math.floor(Math.random() * data.length)];
  res.json(preguntaRandom);
});
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`API corriendo en http://localhost:${PORT}`);
});


module.exports = app;
