const Docente = require('../models/docente.model');
const { validationResult } = require('express-validator');
const DocenteMessages = require("../messages/docente.messages");
const bcrypt = require("bcryptjs");
const crypto = require("crypto");

exports.get = async (req, res) => {
    try {

        const docentes = await Docente.find(req.query).exec();

        let message = DocenteMessages.success.s2;

        if (docentes.length === 0) {
            message = DocenteMessages.success.s5;
        }

        message.body = docentes;
        return res.status(message.http).send(message);

    } catch (error) {

        console.error("Erro ao buscar docentes:", error);

        // Define uma mensagem de erro 500
        const errorMessage = {
            http: 500,
            code: "InternalError",
            message: "Ocorreu um erro interno no servidor ao buscar os docentes."
        };

        return res.status(errorMessage.http).send(errorMessage);
    }
};


exports.create = (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(406).json({ errors: errors.array() });

    try {
        // Gera chaves para o JWT não dar erro no login depois
        const privateKey = crypto.randomBytes(32).toString('hex');
        const publicKey = crypto.randomBytes(32).toString('hex');

        const newDocente = new Docente({
            nome: req.body.nome,
            email: req.body.email,
            curso: req.body.curso,
            auth: {
                username: req.body.auth.username,
                password: req.body.auth.password,
                public_key: publicKey,
                private_key: privateKey
            }
        });

        newDocente.save((error, docente) => {
            if (error) return res.status(500).send({ message: "Erro na BD", error });
            let message = DocenteMessages.success.s1;
            message.body = docente;
            return res.status(message.http).send(message);
        });
    } catch (err) {
        return res.status(500).send({ message: "Erro no servidor", error: err.message });
    }
};


exports.update = (req, res) => {
    const errors = validationResult(req).array();
    if (errors.length > 0) return res.status(406).send(errors);

    Docente.findOneAndUpdate({
        _id: req.params.id
    }, {
        $set: req.body
    }, {
        new: true
    }, (error, docente) => {
        if (error) throw error;
        if (!docente) return res.status(DocenteMessages.error.e0.http).send(DocenteMessages.error.e0);

        let message = DocenteMessages.success.s1;
        message.body = docente;
        return res.status(message.http).send(message);

    });
}

exports.delete = (req, res) => {
    const errors = validationResult(req).array();
    if (errors.length > 0) return res.status(406).send(errors);

    Docente.deleteOne({
        _id: req.params.id
    }, (error, result) => {
        if (error) throw error;
        if (result.deletedCount <= 0) return res.status(DocenteMessages.error.e0.http).send(DocenteMessages.error.e0);
        return res.status(DocenteMessages.success.s3.http).send(DocenteMessages.success.s3);

    });
}


exports.getOne = (req, res) => {

    const errors = validationResult(req).array();
    if (errors.length > 0) return res.status(406).send(errors);

    Docente.findOne({
        _id: req.params.id
    }, (error, docente) => {
        if (error) throw error;
        if (!docente) return res.status(DocenteMessages.error.e0.http).send(DocenteMessages.error.e0);
        let message = DocenteMessages.success.s2;
        message.body = docente;
        return res.status(message.http).send(message);
    });

}

exports.activate = (req, res) => {
    const errors = validationResult(req).array();
    if (errors.length > 0) return res.status(406).send(errors);

    Docente.updateOne({
        _id: req.params.id
    }, {
        $set: {
            active: true
        }
    }, (error, result) => {
        if (error) throw error;

        if (result.n <= 0) return res.status(DocenteMessages.error.e0.http).send(DocenteMessages.error.e0);
        return res.status(DocenteMessages.success.s6.http).send(DocenteMessages.success.s6);

    });
}

exports.deactivate = (req, res) => {
    const errors = validationResult(req).array();
    if (errors.length > 0) return res.status(406).send(errors);

    Docente.updateOne({
        _id: req.params.id
    }, {
        $set: {
            active: false
        }
    }, (error, result) => {
        if (error) throw error;

        if (result.n <= 0) return res.status(DocenteMessages.error.e0.http).send(DocenteMessages.error.e0);
        return res.status(DocenteMessages.success.s4.http).send(DocenteMessages.success.s4);

    });
}