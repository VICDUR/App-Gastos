// const express = require("express");
// const jwt = require("jsonwebtoken");
// const bcrypt = require("bcrypt");
// const validator = require("validator");

// const User = require("../models/Users");

// const router = express.Router();

// // Registro de usuarios

// router.post("/register", async (req, resp) => {
//   try {
//     const { name, email, password } = req.body;
//     if (!validator.isEmail(email)) {
//       return resp
//         .status(400)
//         .json({ error: "Corrreo electronico es invalido" });
//     }
//     if (!validator.isLength(password, { min: 6 })) {
//       return resp
//         .status(400)
//         .json({ error: "La contraseña debe tener minimo 6 caracteres" });
//     }
//     const existingUser = await User.findOne({ email });
//     if (existingUser) {
//       return resp
//         .status(400)
//         .json({ error: "Ya existe un usuario con este correo" });
//     }

//     const hashedPassword = await bcrypt.hash(password, 10);

//     const user = new User({ name, email, password: hashedPassword });

//     await user.save();

//     resp.status(200).json({ message: "Usuario registrado con exito" });
//   } catch (error) {
//     console.error(error);
//     resp.status(400).json({ error: error.message });
//   }
// });

// // login
// router.post("/login", async (req, resp) => {
//   try {
//     const { email, password } = req.body;
//     const user = User.findOne({ email });
//     if (!user) return resp.status(404).json({ error: "Usuario no econtrado" });
//     const isMatch = await bcrypt.compare(password, user.password);
//     if (!isMatch)
//       return resp.status(404).json({ error: "contraseña incorrecta" });

//     const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
//       expirenIn: "id",
//     });
//     resp.status(200).json({ token });
//   } catch (error) {
//     console.error(error);
//     resp.status(400).json({ error: error.message });
//   }
// });

// module.exports = router;

const express = require("express");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const User = require("../models/Users");
const validator = require("validator");
const router = express.Router();
// Registro de usuarios
router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!validator.isEmail(email)) {
      return res.status(400).json({ error: "Correo electrónico es inválido" });
    }
    if (!validator.isLength(password, { min: 6 })) {
      return res
        .status(400)
        .json({ error: "La contraseña debe tener minimo 6 caracteres" });
    }
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res
        .status(400)
        .json({ error: "Ya existe un usuario con este correo" });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({ name, email, password: hashedPassword });
    await user.save();
    res.status(200).json({ message: "Usuario registrado con exito" });
  } catch (error) {
    console.error(error);
    res.status(400).json({ error: error.message });
  }
});

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ error: "Usuario no encontrado" });
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.status(401).json({ error: "Constraseña incorrecta" });
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "1d",
    });
    res.status(200).json({ token });
  } catch (error) {
    console.error(error);
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;
