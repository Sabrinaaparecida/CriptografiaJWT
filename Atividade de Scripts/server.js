import express from "express";
import usuarioRoutes from "./src/routes/usuariosRoutes.js";
import sequelize from "./src/config/database.js";
import Usuario from "./src/models/usuarioModel.js";

const app = express();
const PORT = 3000;

app.use(express.json());
app.use("/usuario", usuarioRoutes);

sequelize.sync()
  .then(() => {
    console.log("Banco de dados sincronizado com sucesso!");
    app.listen(PORT, () => console.log(`Servidor rodando em http://localhost:${PORT}`));
  })
  .catch((erro) => console.error("Erro ao conectar ao banco:", erro));