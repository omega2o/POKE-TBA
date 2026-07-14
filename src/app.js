const express = require("express");
const cors = require("cors");

const gameRoutes = require("./routes/gameRoutes");
const typeRoutes = require("./routes/typeRoutes");
const abilityRoutes = require("./routes/abilityRoutes");
const moveRoutes = require("./routes/moveRoutes");

const app = express();

app.use(cors());
app.use(express.json());


app.use("/games", gameRoutes);
app.use("/types", typeRoutes);
app.use("/abilities", abilityRoutes);
app.use("/moves", moveRoutes);

app.get("/", (req, res) => {
    res.send("API do POKE-TBA funcionando!");
});

module.exports = app;



