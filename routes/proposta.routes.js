const express = require('express');
let router = express.Router();
const PropostaController = require('../controllers/proposta.controller');
const {
    body,
    param,
    sanitizeBody
} = require('express-validator');
const CONFIG = require("../config/config");
const AuthController = require("../controllers/auth.controller");

router.route('/')
    .get(AuthController.checkAuth, PropostaController.get)
    .post(AuthController.checkAuth, [body('titulo').isString(),
    body('descritivo').isString(),
    body('objetivo').isString(),
    body('id_docente').isMongoId(),
    body('id_aluno').isMongoId()
    ], PropostaController.create);

router.route("/deactivate/:id")
    .put(AuthController.checkAuth, [param("id").isMongoId()], PropostaController.deactivate);

router.route("/activate/:id")
    .put(AuthController.checkAuth, [param("id").isMongoId()], PropostaController.activate);

router.route('/:id')
    .get(AuthController.checkAuth, [param("id").isMongoId()], PropostaController.getOne)
    .put(AuthController.checkAuth, [param("id").isMongoId()], PropostaController.update)
    .delete(AuthController.checkAuth, [param("id").isMongoId()], PropostaController.delete);

module.exports = router;