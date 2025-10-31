import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import Usuario from "../models/usuarioModel.js";

const SECRET = "meusegredo123";

export const UsuarioController = {
  async inserir(req, res) {
    try {
      const { nome, email, senha } = req.body;

      const senhaCriptografada = await bcrypt.hash(senha, 10);

      const usuario = await Usuario.create({
        nome,
        email,
        senha: senhaCriptografada,
      });

      res.status(201).json({ mensagem: "Usuário cadastrado com sucesso", usuario });
    } catch (erro) {
      res.status(500).json({ erro: "Erro ao cadastrar usuário", detalhes: erro.message });
    }
  },

  async validar(req, res) {
    try {
      const { email, senha } = req.body;

      const usuario = await Usuario.findOne({ where: { email } });

      if (!usuario) {
        return res.status(404).json({ erro: "Usuário não encontrado" });
      }

      const senhaCorreta = await bcrypt.compare(senha, usuario.senha);

      if (!senhaCorreta) {
        return res.status(401).json({ erro: "Senha incorreta" });
      }

      const token = jwt.sign(
        { id: usuario.id, email: usuario.email },
        SECRET,
        { expiresIn: "1h" }
      );

      res.json({ mensagem: "Login realizado com sucesso", token });
    } catch (erro) {
      res.status(500).json({ erro: "Erro ao validar login", detalhes: erro.message });
    }
  },
};