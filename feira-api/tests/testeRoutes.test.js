const request = require('supertest');
const app = require('../src/app');

jest.mock('../src/models/mensagemModels', () => ({
  addMensagem: jest.fn(async (autorId, doacaoId, conteudo) => ({
    id_mensagem: 1,
    autorId,
    doacaoId,
    conteudo,
    enviadoEm: new Date().toISOString()
  })),
  getMensagensByDoacao: jest.fn(async (doacaoId) => ([
    { id_mensagem: 1, conteudo: 'teste', autorId: 1, doacaoId: Number(doacaoId), enviadoEm: new Date().toISOString() }
  ])),
  getAllMensagens: jest.fn(async () => ([])),
  getMensagemById: jest.fn(async (id) => null),
  deleteMensagem: jest.fn(async (id) => ({ id_mensagem: Number(id) }))
}));

describe('Mensagens routes', () => {
  it('POST /api/mensagens should create a message', async () => {
    const res = await request(app)
      .post('/api/mensagens')
      .send({ autorId: 1, doacaoId: 2, conteudo: 'Olá' });

    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty('id_mensagem');
  });

  it('GET /api/mensagens/doacao/:id_doacao should return messages for a doacao', async () => {
    const res = await request(app).get('/api/mensagens/doacao/2');

    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });
});