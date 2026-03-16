const jwt = require("jsonwebtoken");

const auth = (req, resp, next) => {
  const autHeader = req.header("Authorization");

  if (!autHeader || !autHeader.startsWith("Bearer")) {
    return resp
      .status(401)
      .json({ error: "Token no proporcionado o malformado" });
  }

  const token = autHeader.split(" ")[1];

  try {
    const verified = jwt.verify(token, process.env.JWT_SECRET);

    req.user = verified;

    next();
  } catch (error) {
    console.error(error);
    let message = "Token invalido";

    if (error.name === "TokenExpiredError") message = "Token expirado";

    resp.status(400).json({ error: message });
  }
};

module.exports = auth;

// const jwt = require("jsonwebtoken");
// const auth = (req, res, next) => {
//     const authHeader = req.header("Authorization");
//     if(!authHeader || !authHeader.startsWith("Bearer ")) {
//         return res.status(401).json({error: "Token no proporcionado o malformado"})
//     }
//     const token = authHeader.split(" ")[1];
//     try {
//         const verified = jwt.verify(token, process.env.JWT_SECRET);
//         req.user = verified;
//         next();
//     } catch (error) {
//         console.error(error);
//         let message = "Token inválido";
//         if(error.name === "TokenExpiredError") message = "Token expirado";
//         res.status(400).json({error: message})
//     }
// }
// module.exports = auth;
