const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  // ---- categorias ----
  console.log("Seed: categorias...");
  await prisma.categoria.createMany({
    data: [
      { nome: 'Alimentos' },
      { nome: 'Roupas' },
      { nome: 'Brinquedos' },
      { nome: 'Eletrônicos' },
      { nome: 'Calçados' },
      { nome: 'Livros' },
      { nome: 'Acessórios' },
      { nome: 'Móveis' },
      { nome: 'Outros' }
    ],
    skipDuplicates: true,
  });
  console.log("Categorias aplicadas.");

  // ---- usuários fictícios ----
  const senha = '123456';
  const senhaHash = await bcrypt.hash(senha, 10);

  const usuariosData = [
    {
      nome: 'Admin Teste',
      email: 'admin@teste.com',
      telefone: '99999-9999',
      cidade: 'Cidade Teste',
      bairro: 'Centro',
    },
    {
      nome: 'Maria Silva',
      email: 'maria@teste.com',
      telefone: '88888-8888',
      cidade: 'Fortaleza',
      bairro: 'Santa Elisa',
    },
    {
      nome: 'João Souza',
      email: 'joao@teste.com',
      telefone: '77777-7777',
      cidade: 'Fortaleza',
      bairro: 'Tancredo Neves',
    },
    {
      nome: 'Ana Oliveira',
      email: 'ana@teste.com',
      telefone: '66666-6666',
      cidade: 'Juazeiro do Norte',
      bairro: 'João Cabral',
    },
  ];

  const usuarios = [];
  for (const data of usuariosData) {
    const usuario = await prisma.usuario.upsert({
      where: { email: data.email },
      update: {
        ...data,
        senhaHash,
      },
      create: {
        ...data,
        senhaHash,
      },
    });
    usuarios.push(usuario);
  }

  console.log("Usuários criados/atualizados:", usuarios.map(u => ({ id: u.id_usuario, email: u.email })));

  // ---- produtos fictícios ----
  console.log("Seed: produtos...");
  await prisma.produto.createMany({
    data: [
      {
        titulo: 'Camiseta Azul',
        descricao: 'Camiseta de algodão, tamanho M',
        condicao: 'usada',
        imagemUrl: 'https://img.olx.com.br/images/64/646564200632879.jpg',
        quantidade: 1,
        cidade: 'Fortaleza',
        bairro: 'Santa Elisa',
        usuarioId: usuarios[1].id_usuario, // Maria
        categoriaId: 1, // Roupas
        createdAt: '04-09-2025',
      },
      {
        titulo: 'Bonecas Barbie',
        descricao: 'Vão com acessórios',
        condicao: 'usadas',
        imagemUrl: 'https://images.tcdn.com.br/img/img_prod/608666/par_barbie_usada_princesa_e_bailarina_mattel_24162_3_a29bfcd24995fcf75513dd48c6100a32.jpg',
        quantidade: 2,
        cidade: 'Fortaleza',
        bairro: 'Tancredo Neves',
        usuarioId: usuarios[2].id_usuario, // João
        categoriaId: 2, // Brinquedos
        createdAt: '29-08-2025',
      },
      {
        titulo: 'Fone Bluetooth',
        descricao: 'Com case de carregamento',
        condicao: 'usado',
        imagemUrl: 'https://photos.enjoei.com.br/fone-de-ouvido-bluetooth-100-original-xiaomi-airdots-2-pronta-entrega-60459587/800x800/czM6Ly9waG90b3MuZW5qb2VpLmNvbS5ici9wcm9kdWN0cy8yMDYzMDQ1Ni9lMmJiOTcwMjc3OWQ4YzE5MzkwNTEzMDVjMTQ4ZDJhNC5qcGc',
        quantidade: 1,
        usuarioId: usuarios[3].id_usuario, // Ana
        categoriaId: 3, // Eletrônicos
        createdAt: '23-09-2025',
      },
      {
        titulo: 'Tênis',
        descricao: 'Tênis esportivo, tamanho 42',
        condicao: 'novo',
        imagemUrl: 'https://photos.enjoei.com.br/tenis-nike-pouco-usado/1200xN/czM6Ly9waG90b3MuZW5qb2VpLmNvbS5ici9wcm9kdWN0cy8zMzI1ODkwNy8zZGJiN2ExZWExZGJiNWE1Yzg0NjJjMzQ0YzAzM2ZlZS5qcGc',
        quantidade: 1,
        cidade: 'Fortaleza',
        bairro: 'Santa Elisa',
        usuarioId: usuarios[1].id_usuario, // Maria
        categoriaId: 4, // Calçados
        createdAt: '26-08-2025',
      },
      {
        titulo: 'Livros',
        descricao: 'Vários autores',
        condicao: 'usados',
        imagemUrl: 'https://www.seboavalovara.com.br/wp-content/uploads/2020/09/WhatsApp-Image-2020-09-17-at-15.03.19.jpeg',
        quantidade: 24,
        cidade: 'Fortaleza',
        bairro: 'Tancredo Neves',
        usuarioId: usuarios[2].id_usuario, // João
        categoriaId: 5, // Livros
        createdAt: '29-08-2025',
      },
    ],
    skipDuplicates: true,
  });
  console.log("Produtos aplicados.");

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