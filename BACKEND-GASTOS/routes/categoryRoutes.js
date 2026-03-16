// const express = require("express");
// const auth = require("../middleware/auth");
// const Category = require("../models/Category");

// const router = express.Router();

// router.post("/new", auth, async (req, resp) => {
//   try {
//     const name = req.body.name;
//     const existingCategory = await Category.findOne({
//       name: name.trim(),
//       user: req.user.id,
//     });
//     if (existingCategory)
//       return resp
//         .status(400)
//         .json({ error: "ya existe unca categoria con este nombre" });
//     const category = new Category({ name, user: req.user.id });
//     await category.save();
//     resp.status(201).json("Categoria Creada correctamente");
//   } catch (error) {}
// });

// module.exports = router;

const express = require("express");
const auth = require("../middleware/auth");
const Category = require("../models/Category");
const router = express.Router();
router.post("/new", auth, async (req, res) => {
  try {
    const name = req.body.name;
    const existingCategory = await Category.findOne({
      name: name.trim(),
      user: req.user.id,
    });
    if (existingCategory) {
      return res
        .status(400)
        .json({ error: "Ya existe una categoria con este nombre" });
    }
    const category = new Category({ name, user: req.user.id });
    await category.save();
    res.status(201).json("Categoria creada correctamente");
  } catch (error) {
    console.error(error);
    res.status(400).json({ error: error.message });
  }
});

// Listar todas las categorias
router.get("/list", auth, async (req, res) => {
  try {
    const categories = await Category.find({ user: req.user.id });
    res.json(categories);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
});

// Actualizar una categoria
// Actualizar una categoria
router.put("/:id", auth, async (req, res) => {
  const name = req.body.name;
  try {
    const existingCategory = await Category.findOne({
      name: name.trim(),
      user: req.user.id,
      _id: { $ne: req.params.id },
    });
    if (existingCategory) {
      return res
        .status(400)
        .json({ error: "Ya existe una categoria con ese nombre" });
    }
    const category = await Category.findByIdAndUpdate(
      { _id: req.params.id, user: req.user.id },
      { name },
      { new: true, runValidators: true },
    );
    if (!category)
      return res.status(404).json({ error: "Categoria no existe" });
    res.json("Categoria actualizada correctamente");
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al actualizar la categoria" });
  }
});

module.exports = router;
