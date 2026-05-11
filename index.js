const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const data = [
  {
    pregunta: "¿Cuál es la capital de Argentina?",
    respuesta: "Buenos Aires",
    opciones: ["Córdoba", "Rosario", "Buenos Aires", "Mendoza"],
  },
  {
    pregunta: "¿Cuántos jugadores tiene un equipo de fútbol?",
    respuesta: "11",
    opciones: ["9", "10", "11", "12"],
  },
  {
    pregunta: "¿Qué cantante interpreta 'Muchachos'?",
    respuesta: "La Mosca",
    opciones: ["La Beriso", "La Mosca", "Airbag", "Ciro"],
  },
  {
    pregunta: "¿Quién ganó el Mundial 2022?",
    respuesta: "Argentina",
    opciones: ["Brasil", "Francia", "Argentina", "España"],
  },
  {
    pregunta: "¿Qué planeta es conocido como el planeta rojo?",
    respuesta: "Marte",
    opciones: ["Venus", "Marte", "Júpiter", "Saturno"],
  },
  {
    pregunta: "¿Quién es el máximo ídolo de Boca Juniors?",
    respuesta: "Riquelme",
    opciones: ["Palermo", "Maradona", "Riquelme", "Tevez"],
  },
  {
    pregunta: "¿Cuál es el océano más grande?",
    respuesta: "Pacífico",
    opciones: ["Atlántico", "Índico", "Pacífico", "Ártico"],
  },
  {
    pregunta: "¿Qué actriz protagoniza 'Barbie'?",
    respuesta: "Margot Robbie",
    opciones: ["Emma Stone", "Margot Robbie", "Jennifer Lawrence", "Gal Gadot"],
  },
  {
    pregunta: "¿Cuál es el símbolo químico del oro?",
    respuesta: "Au",
    opciones: ["Ag", "Au", "Fe", "O"],
  },
  {
    pregunta: "¿Qué banda argentina canta 'Persiana Americana'?",
    respuesta: "Soda Stereo",
    opciones: ["Los Piojos", "Soda Stereo", "Virus", "Airbag"],
  },

  {
    pregunta: "¿Qué selección ganó la Copa América 2021?",
    respuesta: "Argentina",
    opciones: ["Brasil", "Uruguay", "Argentina", "Chile"],
  },
  {
    pregunta: "¿Quién pintó la Mona Lisa?",
    respuesta: "Leonardo da Vinci",
    opciones: ["Picasso", "Van Gogh", "Da Vinci", "Miguel Ángel"],
  },
  {
    pregunta: "¿Cuál es el animal más rápido del mundo?",
    respuesta: "Guepardo",
    opciones: ["León", "Águila", "Guepardo", "Tigre"],
  },
  {
    pregunta: "¿Qué app pertenece a Meta?",
    respuesta: "Instagram",
    opciones: ["TikTok", "Twitter", "Instagram", "Snapchat"],
  },
  {
    pregunta: "¿En qué país está la Torre Eiffel?",
    respuesta: "Francia",
    opciones: ["Italia", "España", "Francia", "Alemania"],
  },
  {
    pregunta: "¿Qué jugador argentino ganó más Balones de Oro?",
    respuesta: "Messi",
    opciones: ["Maradona", "Di María", "Messi", "Agüero"],
  },
  {
    pregunta: "¿Cuál es el idioma oficial de Brasil?",
    respuesta: "Portugués",
    opciones: ["Español", "Portugués", "Inglés", "Italiano"],
  },
  {
    pregunta: "¿Qué instrumento tiene teclas blancas y negras?",
    respuesta: "Piano",
    opciones: ["Guitarra", "Violín", "Piano", "Batería"],
  },
  {
    pregunta: "¿Cuál es la red social del pajarito azul?",
    respuesta: "Twitter",
    opciones: ["Facebook", "Instagram", "TikTok", "Twitter"],
  },
  {
    pregunta: "¿Qué superhéroe es Bruce Wayne?",
    respuesta: "Batman",
    opciones: ["Superman", "Iron Man", "Batman", "Flash"],
  },

  {
    pregunta: "¿Quién escribió Harry Potter?",
    respuesta: "J.K. Rowling",
    opciones: ["Stephen King", "J.K. Rowling", "Tolkien", "Cervantes"],
  },
  {
    pregunta: "¿Cuál es el río más largo del mundo?",
    respuesta: "Nilo",
    opciones: ["Amazonas", "Paraná", "Nilo", "Mississippi"],
  },
  {
    pregunta: "¿Qué país tiene forma de bota?",
    respuesta: "Italia",
    opciones: ["Portugal", "Italia", "Chile", "México"],
  },
  {
    pregunta: "¿Cuál es el club de Messi en 2026?",
    respuesta: "Inter Miami",
    opciones: ["Barcelona", "PSG", "Inter Miami", "Newell's"],
  },
  {
    pregunta: "¿Qué serie tiene un personaje llamado Eleven?",
    respuesta: "Stranger Things",
    opciones: ["Dark", "Breaking Bad", "Stranger Things", "Lost"],
  },
  {
    pregunta: "¿Cuál es el resultado de 9 x 9?",
    respuesta: "81",
    opciones: ["72", "81", "99", "91"],
  },
  {
    pregunta: "¿Qué bebida se toma tradicionalmente en Argentina?",
    respuesta: "Mate",
    opciones: ["Té", "Mate", "Café", "Chocolate"],
  },
  {
    pregunta: "¿Qué color se obtiene mezclando azul y amarillo?",
    respuesta: "Verde",
    opciones: ["Naranja", "Rojo", "Verde", "Violeta"],
  },
  {
    pregunta: "¿Qué empresa creó Windows?",
    respuesta: "Microsoft",
    opciones: ["Apple", "Google", "Microsoft", "IBM"],
  },
  {
    pregunta: "¿Quién canta 'La Bachata'?",
    respuesta: "Manuel Turizo",
    opciones: ["Bad Bunny", "Rauw Alejandro", "Turizo", "Feid"],
  },

  {
    pregunta: "¿Cuál es el país más grande del mundo?",
    respuesta: "Rusia",
    opciones: ["China", "Estados Unidos", "Rusia", "Canadá"],
  },
  {
    pregunta: "¿Qué jugador era conocido como 'El Diego'?",
    respuesta: "Maradona",
    opciones: ["Messi", "Tevez", "Maradona", "Batistuta"],
  },
  {
    pregunta: "¿Qué saga tiene a Darth Vader?",
    respuesta: "Star Wars",
    opciones: ["Marvel", "Harry Potter", "Star Wars", "DC"],
  },
  {
    pregunta: "¿Cuál es el continente de Egipto?",
    respuesta: "África",
    opciones: ["Asia", "Europa", "África", "Oceanía"],
  },
  {
    pregunta: "¿Qué animal dice 'miau'?",
    respuesta: "Gato",
    opciones: ["Perro", "León", "Gato", "Caballo"],
  },
  {
    pregunta: "¿Cuál es el navegador de Google?",
    respuesta: "Chrome",
    opciones: ["Firefox", "Safari", "Chrome", "Edge"],
  },
  {
    pregunta: "¿Qué país ganó el Mundial 2014?",
    respuesta: "Alemania",
    opciones: ["Argentina", "Brasil", "Alemania", "España"],
  },
  {
    pregunta: "¿Quién canta 'BZRP Music Sessions' con Shakira?",
    respuesta: "Bizarrap",
    opciones: ["Duki", "Bizarrap", "Tiago PZK", "Trueno"],
  },
  {
    pregunta: "¿Cuál es el metal líquido?",
    respuesta: "Mercurio",
    opciones: ["Oro", "Hierro", "Mercurio", "Plata"],
  },
  {
    pregunta: "¿Qué estación sigue después del invierno?",
    respuesta: "Primavera",
    opciones: ["Otoño", "Verano", "Primavera", "Monzón"],
  },

  {
    pregunta: "¿Qué club argentino tiene la banda roja?",
    respuesta: "River Plate",
    opciones: ["Boca", "Racing", "River Plate", "Independiente"],
  },
  {
    pregunta: "¿Qué fruta tiene semillas afuera?",
    respuesta: "Frutilla",
    opciones: ["Banana", "Frutilla", "Manzana", "Pera"],
  },
  {
    pregunta: "¿Qué app se usa para videos cortos?",
    respuesta: "TikTok",
    opciones: ["Spotify", "TikTok", "WhatsApp", "Zoom"],
  },
  {
    pregunta: "¿Quién descubrió América?",
    respuesta: "Cristóbal Colón",
    opciones: ["Magallanes", "Napoleón", "Colón", "San Martín"],
  },
  {
    pregunta: "¿Qué gas respiramos principalmente?",
    respuesta: "Oxígeno",
    opciones: ["Nitrógeno", "Oxígeno", "Helio", "CO2"],
  },
  {
    pregunta: "¿Cuál es el país del tango?",
    respuesta: "Argentina",
    opciones: ["Uruguay", "España", "Argentina", "Chile"],
  },
  {
    pregunta: "¿Qué serie trata sobre narcotráfico en Colombia?",
    respuesta: "Narcos",
    opciones: ["Elite", "Narcos", "Ozark", "Dark"],
  },
  {
    pregunta: "¿Cuántos días tiene una semana?",
    respuesta: "7",
    opciones: ["5", "6", "7", "8"],
  },
  {
    pregunta: "¿Qué animal es el rey de la selva?",
    respuesta: "León",
    opciones: ["Elefante", "León", "Tigre", "Mono"],
  },
  {
    pregunta: "¿Qué selección usa camiseta amarilla?",
    respuesta: "Brasil",
    opciones: ["Argentina", "Brasil", "Italia", "Francia"],
  },

  {
    pregunta: "¿Cuál es la moneda de Estados Unidos?",
    respuesta: "Dólar",
    opciones: ["Peso", "Euro", "Dólar", "Real"],
  },
  {
    pregunta: "¿Quién creó Facebook?",
    respuesta: "Mark Zuckerberg",
    opciones: ["Bill Gates", "Elon Musk", "Mark Zuckerberg", "Steve Jobs"],
  },
  {
    pregunta: "¿Qué película tiene un barco llamado Titanic?",
    respuesta: "Titanic",
    opciones: ["Avatar", "Titanic", "Gladiador", "Interestelar"],
  },
  {
    pregunta: "¿Qué color tiene el cielo despejado?",
    respuesta: "Azul",
    opciones: ["Rojo", "Verde", "Azul", "Negro"],
  },
  {
    pregunta: "¿Cuál es el país de los tacos?",
    respuesta: "México",
    opciones: ["Perú", "España", "México", "Brasil"],
  },
  {
    pregunta: "¿Qué jugador argentino le dicen 'La Pulga'?",
    respuesta: "Messi",
    opciones: ["Agüero", "Messi", "Di María", "Tevez"],
  },
  {
    pregunta: "¿Qué red social usa videos y filtros?",
    respuesta: "Instagram",
    opciones: ["LinkedIn", "Instagram", "Reddit", "Telegram"],
  },
  {
    pregunta: "¿Qué película tiene a Woody y Buzz?",
    respuesta: "Toy Story",
    opciones: ["Cars", "Toy Story", "Shrek", "Frozen"],
  },
  {
    pregunta: "¿Cuál es el resultado de 100 / 10?",
    respuesta: "10",
    opciones: ["5", "10", "20", "100"],
  },
  {
    pregunta: "¿Qué instrumento toca un baterista?",
    respuesta: "Batería",
    opciones: ["Piano", "Guitarra", "Batería", "Flauta"],
  },

  {
    pregunta: "¿Quién fue el libertador de Argentina?",
    respuesta: "San Martín",
    opciones: ["Belgrano", "Moreno", "San Martín", "Sarmiento"],
  },
  {
    pregunta: "¿Qué animal vive en el agua?",
    respuesta: "Pez",
    opciones: ["Perro", "Pez", "Caballo", "Tigre"],
  },
  {
    pregunta: "¿Qué app se usa para mensajes?",
    respuesta: "WhatsApp",
    opciones: ["Spotify", "WhatsApp", "Netflix", "Uber"],
  },
  {
    pregunta: "¿Cuál es el país de Messi?",
    respuesta: "Argentina",
    opciones: ["Brasil", "España", "Argentina", "Italia"],
  },
  {
    pregunta: "¿Qué serie tiene dragones?",
    respuesta: "Game of Thrones",
    opciones: ["Friends", "Game of Thrones", "Dark", "The Office"],
  },
  {
    pregunta: "¿Cuál es el tercer mes del año?",
    respuesta: "Marzo",
    opciones: ["Febrero", "Marzo", "Abril", "Junio"],
  },
  {
    pregunta: "¿Qué color tiene una banana madura?",
    respuesta: "Amarillo",
    opciones: ["Rojo", "Azul", "Amarillo", "Verde"],
  },
  {
    pregunta: "¿Qué empresa creó el iPhone?",
    respuesta: "Apple",
    opciones: ["Samsung", "Apple", "Motorola", "Nokia"],
  },
  {
    pregunta: "¿Quién canta 'Ella Baila Sola'?",
    respuesta: "Peso Pluma",
    opciones: ["Bad Bunny", "Peso Pluma", "Duki", "Feid"],
  },
  {
    pregunta: "¿Cuál es el satélite natural de la Tierra?",
    respuesta: "Luna",
    opciones: ["Sol", "Marte", "Luna", "Venus"],
  }
];
app.get("/", (req, res) => {
  res.send("API de Preguntados funcionando");
});


app.get("/api/pregunta", (req, res) => {
  const preguntaRandom = data[Math.floor(Math.random() * data.length)];
  res.json(preguntaRandom);
});
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`API corriendo en http://localhost:${PORT}`);
});


