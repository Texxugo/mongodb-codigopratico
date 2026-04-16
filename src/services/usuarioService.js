const Usuario = require('../models/Usuario');

async function criarUsuarios() {
  try {
    const usuarios = await Usuario.insertMany([
      {
        nome: 'Gustavo Freitas',
        idade: 25,
        email: 'gustavo.freitas@outlook.com',
        cargo: 'Analista Administrativo ',
        hobbies: ['Estudar', 'Dormir']
      },
      {
        nome: 'Maria Silva',
        idade: 30,
        email: 'maria.silva@gmail.com',
        cargo: 'Analista',
        hobbies: ['Ler', 'Correr']
      },
      {
        nome: 'Joao Souza',
        idade: 22,
        email: 'joao.sz@hotmail.com',
        cargo: 'Estagiario',
        hobbies: ['Estudar']
      }
    ]);

    console.log('Usuários criados com sucesso:');
    console.log(usuarios);
  } catch (error) {
    console.error('Erro ao criar usuários:', error.message);
  }
}

async function listarUsuarios() {
  try {
    const usuarios = await Usuario.find().sort({ idade: 1 });

    console.log('Lista de usuários ordenada por idade:');
    console.log(usuarios);
  } catch (error) {
    console.error('Erro ao listar usuários:', error.message);
  }
}

async function buscarUsuarioPorCargo(cargo) {
  try {
    const usuarios = await Usuario.find({ cargo });

    console.log(`Usuários com cargo ${cargo}:`);
    console.log(usuarios);
  } catch (error) {
    console.error('Erro ao buscar usuários por cargo:', error.message);
  }
}

async function buscarUsuarioPorNome(nome) {
  try {
    const usuarios = await Usuario.find({
      nome: { $regex: nome, $options: 'i' }
    });

    console.log(`Busca por nome contendo "${nome}":`);
    console.log(usuarios);
  } catch (error) {
    console.error('Erro ao buscar usuário por nome:', error.message);
  }
}

async function atualizarUsuario(email) {
  try {
    const usuarioAtualizado = await Usuario.findOneAndUpdate(
      { email },
      {
        idade: 26,
        ativo: false,
        $push: { hobbies: 'Academia' }
      },
      {
        new: true,
        runValidators: true
      }
    );

    console.log('Usuário atualizado:');
    console.log(usuarioAtualizado);
  } catch (error) {
    console.error('Erro ao atualizar usuário:', error.message);
  }
}

async function deletarUsuario(email) {
  try {
    const usuarioDeletado = await Usuario.findOneAndDelete({ email });

    console.log('Usuário deletado:');
    console.log(usuarioDeletado);
  } catch (error) {
    console.error('Erro ao deletar usuário:', error.message);
  }
}

async function contarUsuariosAtivos() {
  try {
    const total = await Usuario.countDocuments({ ativo: true });

    console.log('Total de usuários ativos:', total);
  } catch (error) {
    console.error('Erro ao contar usuários ativos:', error.message);
  }
}

module.exports = {
  criarUsuarios,
  listarUsuarios,
  buscarUsuarioPorCargo,
  buscarUsuarioPorNome,
  atualizarUsuario,
  deletarUsuario,
  contarUsuariosAtivos
};