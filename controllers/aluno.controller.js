const Aluno = require('../models/aluno.model');
const {
    validationResult
} = require('express-validator');
const AlunoMessages = require("../messages/aluno.messages");

exports.get = async (req, res) => {
    try {

        const alunos = await Aluno.find(req.query).exec();

        let message = AlunoMessages.success.s2;

        if (alunos.length === 0) {
            message = AlunoMessages.success.s5;
        }

        message.body = alunos;
        return res.status(message.http).send(message);

    } catch (error) {

        console.error("Erro ao buscar alunos:", error);

        // Define uma mensagem de erro 500
        const errorMessage = {
            http: 500,
            code: "InternalError",
            message: "Ocorreu um erro interno no servidor ao buscar os alunos."
        };

        return res.status(errorMessage.http).send(errorMessage);
    }
};


exports.create = async (req, res) => {
    // 1. Validação Express-Validator (OK)
    const errors = validationResult(req).array();
    if (errors.length > 0) return res.status(406).send(errors);

    try {
        // Cria e salva o novo Aluno de forma assíncrona
        const newAluno = new Aluno({
            nome: req.body.nome,
            email: req.body.email,
            curso: req.body.curso
        });

        const aluno = await newAluno.save(); // Awaits a promessa de save

        // 2. Lógica de Sucesso (201 Created)
        let message = AlunoMessages.success.s0;
        message.body = aluno;
        return res.header("location", "/alunos/" + aluno._id).status(message.http).send(message);

    } catch (error) {
        // 3. Tratamento Robusto de Erros (Mongoose Validation/Database Errors)

        // Verifica se é um erro de validação Mongoose (ex: Enum inválido)
        if (error.name === 'ValidationError') {
            // Retorna 400 Bad Request para o cliente
            const validationErrorMessage = {
                http: 400,
                code: "ValidationError",
                message: "Falha na validação dos dados de Aluno. Verifique os campos.",
                details: error.message // Opcional: Para debugar no cliente
            };
            return res.status(validationErrorMessage.http).send(validationErrorMessage);
        }

        // Outros erros (conexão com DB, etc.)
        console.error("Erro fatal ao criar Aluno:", error);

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

    Aluno.findOneAndUpdate({
        _id: req.params.id
    }, {
        $set: req.body
    }, {
        new: true
    }, (error, aluno) => {
        if (error) throw error;
        if (!aluno) return res.status(AlunoMessages.error.e0.http).send(AlunoMessages.error.e0);

        let message = AlunoMessages.success.s1;
        message.body = aluno;
        return res.status(message.http).send(message);

    });
}

exports.delete = (req, res) => {
    const errors = validationResult(req).array();
    if (errors.length > 0) return res.status(406).send(errors);

    Aluno.deleteOne({
        _id: req.params.id
    }, (error, result) => {
        if (error) throw error;
        if (result.deletedCount <= 0) return res.status(AlunoMessages.error.e0.http).send(AlunoMessages.error.e0);
        return res.status(AlunoMessages.success.s3.http).send(AlunoMessages.success.s3);

    });
}

exports.getOne = (req, res) => {

    const errors = validationResult(req).array();
    if (errors.length > 0) return res.status(406).send(errors);

    Aluno.findOne({
        _id: req.params.id
    }, (error, aluno) => {
        if (error) throw error;
        if (!aluno) return res.status(AlunoMessages.error.e0.http).send(AlunoMessages.error.e0);
        let message = AlunoMessages.success.s2;
        message.body = aluno;
        return res.status(message.http).send(message);
    });

}


exports.activate = (req, res) => {
    const errors = validationResult(req).array();
    if (errors.length > 0) return res.status(406).send(errors);

    Aluno.updateOne({
        _id: req.params.id
    }, {
        $set: {
            active: true
        }
    }, (error, result) => {
        if (error) throw error;

        if (result.n <= 0) return res.status(AlunoMessages.error.e0.http).send(AlunoMessages.error.e0);
        return res.status(AlunoMessages.success.s6.http).send(AlunoMessages.success.s6);

    });
}

exports.deactivate = (req, res) => {
    const errors = validationResult(req).array();
    if (errors.length > 0) return res.status(406).send(errors);

    Aluno.updateOne({
        _id: req.params.id
    }, {
        $set: {
            active: false
        }
    }, (error, result) => {
        if (error) throw error;

        if (result.n <= 0) return res.status(AlunoMessages.error.e0.http).send(AlunoMessages.error.e0);
        return res.status(AlunoMessages.success.s4.http).send(AlunoMessages.success.s4);

    });
}