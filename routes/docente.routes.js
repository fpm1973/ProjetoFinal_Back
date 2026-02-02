const express = require('express');
let router = express.Router();
const DocenteController = require('../controllers/docente.controller');
const {
    body,
    param,
    sanitizeBody
} = require('express-validator');
const CONFIG = require("../config/config");
const AuthController = require("../controllers/auth.controller");

router.route('/')
    .get(AuthController.checkAuth, DocenteController.get)
    .post(AuthController.checkAuth, [body('nome').isString(),
    body('email').isString(),
    body('curso').isString(),
    body('auth.username').isAlphanumeric(),
    body('auth.password').isString()
    ], DocenteController.create);



router.route("/deactivate/:id")
    .put(AuthController.checkAuth, [param("id").isMongoId()], DocenteController.deactivate);

router.route("/activate/:id")
    .put(AuthController.checkAuth, [param("id").isMongoId()], DocenteController.activate);

router.route('/:id')
    .get(AuthController.checkAuth, [param("id").isMongoId()], DocenteController.getOne)
    .put(AuthController.checkAuth, [param("id").isMongoId()], DocenteController.update)
    .delete(AuthController.checkAuth, [param("id").isMongoId()], DocenteController.delete);

module.exports = router;