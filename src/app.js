require('dotenv').config();

const conectarBanco = require('./config/database');
const Usuario = require('./models/Usuario');
const {
  criarUsuarios,
  listarUsuarios,
  buscarUsuarioPorCargo,
  buscarUsuarioPorNome,
  atualizarUsuario,
  deletarUsuario,
  contarUsuariosAtivos
} = require('./services/usuarioService');

async function executarApresentacao() {
  await conectarBanco();

  await Usuario.deleteMany({});
  console.log('Banco limpo para iniciar a apresentação.\n');

  console.log('========== CRIANDO USUÁRIOS ==========');
  await criarUsuarios();

  console.log('\n========== LISTANDO TODOS ==========');
  await listarUsuarios();

  console.log('\n========== BUSCANDO POR CARGO ==========');
  await buscarUsuarioPorCargo('Analista');

  console.log('\n========== BUSCANDO POR NOME ==========');
  await buscarUsuarioPorNome('Luis');

  console.log('\n========== ATUALIZANDO USUÁRIO ==========');
  await atualizarUsuario('luis@email.com');

  console.log('\n========== CONTANDO USUÁRIOS ATIVOS ==========');
  await contarUsuariosAtivos();

  console.log('\n========== DELETANDO USUÁRIO ==========');
  await deletarUsuario('joao@email.com');

  console.log('\n========== LISTA FINAL ==========');
  await listarUsuarios();

  process.exit();
}

executarApresentacao();