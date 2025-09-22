const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  console.log("Iniciando seed...");

  // ---- categorias ----
  console.log("Seed: categorias...");
  await prisma.categoria.createMany({
    data: [
      { nome: 'Roupas' },
      { nome: 'Brinquedos' },
      { nome: 'Eletrônicos' },
    ],
    skipDuplicates: true,
  });
  console.log("Categorias aplicadas.");

  // ---- usuário de teste ----
  console.log("Seed: usuário...");
  const senha = '123456';
  const senhaHash = await bcrypt.hash(senha, 10);

  const usuario = await prisma.usuario.upsert({
    where: { email: 'admin@teste.com' },
    update: {
      nome: 'Admin Teste',
      telefone: '99999-9999',
      cidade: 'Cidade Teste',
      bairro: 'Centro',
      senhaHash,
    },
    create: {
      nome: 'Admin Teste',
      email: 'admin@teste.com',
      senhaHash,
      telefone: '99999-9999',
      cidade: 'Cidade Teste',
      bairro: 'Centro',
    },
  });

  console.log("Usuário criado/atualizado:", { id: usuario.id_usuario, email: usuario.email });

  console.log("Seed finalizado com sucesso.");
}

main()
  .catch((e) => {
    console.error("Erro no seed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });