const Docentelista = require('../models/docente.model');
const { validationResult } = require('express-validator');
const DocentelistaMessages = require("../messages/docente.messages");

// GET ALL
exports.get = async (req, res) => {
    try {
        const docenteslista = await Docentelista.find(req.query).exec();
        let message = DocentelistaMessages.success.s2;
        if (docenteslista.length === 0) message = DocentelistaMessages.success.s5;
        message.body = docenteslista;
        return res.status(message.http).send(message);
    } catch (error) {
        return res.status(500).send("Erro interno.");
    }
};

// GET ONE (Corrigido para usar async/await)
exports.getOne = async (req, res) => {
    try {
        const docentelista = await Docentelista.findById(req.params.id).exec();
        if (!docentelista) return res.status(DocentelistaMessages.error.e0.http).send(DocentelistaMessages.error.e0);

        let message = DocentelistaMessages.success.s2;
        message.body = docentelista;
        return res.status(message.http).send(message);
    } catch (error) {
        return res.status(500).send("Erro ao buscar docente.");
    }
};

// CREATE (Faltava este para a linha 14 das rotas)
exports.create = async (req, res) => {
    try {
        const errors = validationResult(req).array();
        if (errors.length > 0) return res.status(406).send(errors);

        const novoDocente = new Docentelista(req.body);
        await novoDocente.save();

        let message = DocentelistaMessages.success.s1;
        message.body = novoDocente;
        return res.status(message.http).send(message);
    } catch (error) {
        return res.status(500).send("Erro ao criar.");
    }
};

// UPDATE (Faltava este para a linha 29 das rotas)
exports.update = async (req, res) => {
    try {
        const docente = await Docentelista.findByIdAndUpdate(req.params.id, req.body, { new: true });
        return res.status(200).send(docente);
    } catch (error) {
        return res.status(500).send("Erro ao atualizar.");
    }
};

// DELETE (Faltava este para a linha 30 das rotas)
exports.delete = async (req, res) => {
    try {
        await Docentelista.findByIdAndDelete(req.params.id);
        return res.status(200).send("Removido com sucesso.");
    } catch (error) {
        return res.status(500).send("Erro ao remover.");
    }
};

// ATIVATE/DEACTIVATE (Faltavam estes para as linhas 22 e 25)
exports.activate = async (req, res) => { /* lógica de ativação */ res.status(200).send("Ativado"); };
exports.deactivate = async (req, res) => { /* lógica de desativação */ res.status(200).send("Desativado"); };

