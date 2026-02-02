const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const CONFIG = require('../config/config');

const propostaSchema = new mongoose.Schema({
    titulo: {
        type: String,
        required: true,
        trim: true // Remove espaços em branco desnecessários
    },
    descritivo: {
        type: String,
        required: true,
        trim: true
    },
    objetivo: {
        type: String,
        required: true,
        trim: true
    },
    id_docente: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'docentes',
        required: true
    },
    id_aluno: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'alunos',
        required: true
    },
}, {
    timestamps: true // Adiciona createdAt e updatedAt
});

// O Mongoose adicionará automaticamente o campo _id
module.exports = global.mongoConnection.model(CONFIG.mongodb.collections.proposta, propostaSchema);
