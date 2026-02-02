const Proposta = require('../models/proposta.model');
const {
    validationResult
} = require('express-validator');
const PropostaMessages = require("../messages/proposta.messages");

exports.get = async (req, res) => {
    try {
        const propostas = await Proposta.find(req.query)
            .populate("id_docente id_aluno", "nome") // Popula o campo 'nome' de ambos
            .exec();

        let message = PropostaMessages.success.s2;
        if (propostas.length === 0) {
            message = PropostaMessages.success.s5;
        }

        message.body = propostas;
        return res.status(message.http).send(message);
    } catch (error) {
        console.error("Erro ao buscar propostas:", error);
        return res.status(500).send({ message: "Erro interno no servidor" });
    }
};


exports.create = async (req, res) => {
    // 1. Validação Express-Validator (OK)
    const errors = validationResult(req).array();
    if (errors.length > 0) return res.status(406).send(errors);

    try {
        // Cria e salva o nova Proposta de forma assíncrona
        const newProposta = new Proposta({
            titulo: req.body.titulo,
            descritivo: req.body.descritivo,
            objetivo: req.body.objetivo,
            id_docente: req.body.id_docente,
            id_aluno: req.body.id_aluno
        });

        const proposta = await newProposta.save(); // Awaits a promessa de save

        // 2. Lógica de Sucesso (201 Created)
        let message = PropostaMessages.success.s0;
        message.body = proposta;
        return res.header("location", "/Propostas/" + proposta._id).status(message.http).send(message);

    } catch (error) {
        // 3. Tratamento Robusto de Erros (Mongoose Validation/Database Errors)

        // Verifica se é um erro de validação Mongoose (ex: Enum inválido)
        if (error.name === 'ValidationError') {
            // Retorna 400 Bad Request para o cliente
            const validationErrorMessage = {
                http: 400,
                code: "ValidationError",
                message: "Falha na validação dos dados da proposta. Verifique os campos.",
                details: error.message // Opcional: Para debugar no cliente
            };
            return res.status(validationErrorMessage.http).send(validationErrorMessage);
        }

        // Outros erros (conexão com DB, etc.)
        console.error("Erro fatal ao criar Proposta:", error);

        const internalError = {
            http: 500,
            code: "InternalError",
            message: "Ocorreu um erro interno no servidor."
        };
        return res.status(internalError.http).send(internalError);
    }
}

exports.update = (req, res) => {
    const errors = validationResult(req).array();
    if (errors.length > 0) return res.status(406).send(errors);

    Proposta.findOneAndUpdate({
        _id: req.params.id
    }, {
        $set: req.body
    }, {
        new: true
    }, (error, proposta) => {
        if (error) throw error;
        if (!proposta) return res.status(PropostaMessages.error.e0.http).send(PropostaMessages.error.e0);

        let message = PropostaMessages.success.s1;
        message.body = proposta;
        return res.status(message.http).send(message);

    });
}

exports.delete = (req, res) => {
    const errors = validationResult(req).array();
    if (errors.length > 0) return res.status(406).send(errors);

    Proposta.deleteOne({
        _id: req.params.id
    }, (error, result) => {
        if (error) throw error;
        if (result.deletedCount <= 0) return res.status(PropostaMessages.error.e0.http).send(PropostaMessages.error.e0);
        return res.status(PropostaMessages.success.s3.http).send(PropostaMessages.success.s3);

    });
}

exports.getOne = (req, res) => {

    const errors = validationResult(req).array();
    if (errors.length > 0) return res.status(406).send(errors);

    Proposta.findOne({
        _id: req.params.id
    }, (error, proposta) => {
        if (error) throw error;
        if (!proposta) return res.status(PropostaMessages.error.e0.http).send(PropostaMessages.error.e0);
        let message = PropostaMessages.success.s2;
        message.body = proposta;
        return res.status(message.http).send(message);
    });

}


exports.activate = (req, res) => {
    const errors = validationResult(req).array();
    if (errors.length > 0) return res.status(406).send(errors);

    Proposta.updateOne({
        _id: req.params.id
    }, {
        $set: {
            active: true
        }
    }, (error, result) => {
        if (error) throw error;

        if (result.n <= 0) return res.status(PropostaMessages.error.e0.http).send(PropostaMessages.error.e0);
        return res.status(PropostaMessages.success.s6.http).send(PropostaMessages.success.s6);

    });
}

exports.deactivate = (req, res) => {
    const errors = validationResult(req).array();
    if (errors.length > 0) return res.status(406).send(errors);

    Proposta.updateOne({
        _id: req.params.id
    }, {
        $set: {
            active: false
        }
    }, (error, result) => {
        if (error) throw error;

        if (result.n <= 0) return res.status(PropostaMessages.error.e0.http).send(PropostaMessages.error.e0);
        return res.status(PropostaMessages.success.s4.http).send(PropostaMessages.success.s4);

    });
}