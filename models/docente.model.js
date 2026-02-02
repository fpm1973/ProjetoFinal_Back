const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const CONFIG = require('../config/config');
const bcrypt = require('bcryptjs');

const docenteSchema = new mongoose.Schema({
  nome: { type: String, required: true, trim: true },
  curso: {
    type: String,
    required: true,
    enum: ['Informática', 'Gestão', 'Economia', 'Mecânica'],
    trim: true
  },
  email: { type: String, required: true, trim: true },
  auth: {
    username: { type: String, unique: true },
    password: { type: String, required: true },
    public_key: String,
    private_key: String
  },
}, {
  timestamps: true
});

// APENAS UM MIDDLEWARE PRE-SAVE
docenteSchema.pre("save", function (next) {
  let docente = this;

  // 1. Gerar chaves apenas na criação (isNew)
  if (this.isNew) {
    this.auth.public_key = Math.random().toString(36).substring(2) + this._id;
    this.auth.private_key = Math.random().toString(36).substring(2) + this._id;
  }

  // 2. Encriptar a password APENAS se ela for nova ou modificada
  if (!docente.isModified('auth.password')) return next();

  bcrypt.genSalt(10, (err, salt) => {
    if (err) return next(err);
    bcrypt.hash(docente.auth.password, salt, (err, hash) => {
      if (err) return next(err);
      docente.auth.password = hash;
      next();
    });
  });
});

module.exports = global.mongoConnection.model(CONFIG.mongodb.collections.docente, docenteSchema);

