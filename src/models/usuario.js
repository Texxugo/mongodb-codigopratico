const mongoose = require('mongoose');

const usuarioSchema = new mongoose.Schema(
  {
    nome: {
      type: String,
      required: [true, 'O nome é obrigatório'],
      minlength: [3, 'O nome deve ter pelo menos 3 caracteres'],
      trim: true
    },
    idade: {
      type: Number,
      required: [true, 'A idade é obrigatória'],
      min: [0, 'A idade não pode ser negativa'],
      max: [120, 'Idade inválida']
    },
    email: {
      type: String,
      required: [true, 'O e-mail é obrigatório'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, 'E-mail inválido']
    },
    cargo: {
      type: String,
      required: [true, 'O cargo é obrigatório'],
      enum: ['Administrador', 'Analista', 'Desenvolvedor', 'Estagiario']
    },
    ativo: {
      type: Boolean,
      default: true
    },
    hobbies: {
      type: [String],
      default: []
    }
  },
  {
    timestamps: true
  }
);

const Usuario = mongoose.model('Usuario', usuarioSchema);

module.exports = Usuario;