const express = require('express');
let router = express.Router();
const AlunoController = require('../controllers/aluno.controller');
const {
    body,
    param,
    sanitizeBody
} = require('express-validator');
const CONFIG = require("../config/config");
const AuthController = require("../controllers/auth.controller");

router.route('/')
    .get(AuthController.checkAuth, AlunoController.get)
    .post(AuthController.checkAuth, [body('nome').isString(),
    body('email').isString(),
    body('curso').isString()
    ], AlunoController.create);

router.route("/deactivate/:id")
    .put(AuthController.checkAuth, [param("id").isMongoId()], AlunoController.deactivate);

router.route("/activate/:id")
    .put(AuthController.checkAuth, [param("id").isMongoId()], AlunoController.activate);

router.route('/:id')
    .get(AuthController.checkAuth, [param("id").isMongoId()], AlunoController.getOne)
    .put(AuthController.checkAuth, [param("id").isMongoId()], AlunoController.update)
    .delete(AuthController.checkAuth, [param("id").isMongoId()], AlunoController.delete);

module.exports = router;