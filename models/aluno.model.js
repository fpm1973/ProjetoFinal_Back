const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const CONFIG = require('../config/config');

const alunoSchema = new mongoose.Schema({
  nome: {
    type: String,
    required: true,
    trim: true // Remove espaços em branco desnecessários
  },
  email: {
    type: String,
    required: true,
    trim: true // Remove espaços em branco desnecessários
  },
  curso: {
    type: String,
    required: true,
    enum: ['Informática', 'Gestão', 'Economia', 'Mecânica'], // Exemplo de valores aceitáveis
    trim: true
  }
}, {
  timestamps: true // Adiciona createdAt e updatedAt
});

// O Mongoose adicionará automaticamente o campo _id
module.exports = global.mongoConnection.model(CONFIG.mongodb.collections.aluno, alunoSchema);
