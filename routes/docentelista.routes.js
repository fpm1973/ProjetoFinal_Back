const express = require('express');
let router = express.Router();
const DocentelistaController = require('../controllers/docentelista.controller');
const { body, param } = require('express-validator');
const AuthController = require("../controllers/auth.controller");

router.route('/')
    // ACESSO PÚBLICO: Qualquer pessoa pode ver a lista
    .get(DocentelistaController.get)
    // ACESSO PROTEGIDO: Só quem tem login pode criar docentes
    .post(AuthController.checkAuth, [
        body('nome').isString(),
        body('email').isString(),
        body('curso').isString(),
        body('auth.username').isAlphanumeric(),
        body('auth.password').isString()
    ], DocentelistaController.create);

router.route('/:id')
    // ACESSO PÚBLICO: Ver detalhes de um docente específico
    .get([param("id").isMongoId()], DocentelistaController.getOne)
    // ACESSO PROTEGIDO: Editar ou apagar requer login
    .put(AuthController.checkAuth, [param("id").isMongoId()], DocentelistaController.update)
    .delete(AuthController.checkAuth, [param("id").isMongoId()], DocentelistaController.delete);

router.route("/deactivate/:id")
    .put(AuthController.checkAuth, [param("id").isMongoId()], DocentelistaController.deactivate);

router.route("/activate/:id")
    .put(AuthController.checkAuth, [param("id").isMongoId()], DocentelistaController.activate);

module.exports = router;