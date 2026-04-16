const mongoose = require('mongoose');

async function conectarBanco() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log('Banco conectado com sucesso!');
  } catch (error) {
    console.error('Erro ao conectar no banco:', error.message);
    process.exit(1);
  }
}

module.exports = conectarBanco;