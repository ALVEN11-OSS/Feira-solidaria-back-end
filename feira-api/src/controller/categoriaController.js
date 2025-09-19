const {
  listarCategorias,
  buscarCategoriaPorId,
  criarCategoria,
  atualizarCategoria,
  deletarCategoria
} = require('../services/categoriaService');

const getAllCategoriasHandler = async(req, res) => {
    try{
        const categorias = await listarCategorias();
        res.status(200).json(categorias);
    }
    catch(error){
        res.status(500).json({error: error.message || "Erro ao buscar categorias"});
    }
}

const getCategoriaByIdHandler = async(req, res) => {
    const id = parseInt(req.params.id_categoria);
    try{
        const categoria = await buscarCategoriaPorId(id);
        if(!categoria){
            return res.status(404).json({error: "Categoria não encontrada"});
        }
        res.status(200).json(categoria);
    }
    catch(error){
        res.status(500).json({error: "Erro ao buscar categoria"});
    }
}

const addCategoriaHandler = async(req, res) => {
    const{nome} = req.body;
    if(!nome){
        return res.status(400).json({error: "Nome é obrigatório"});
    }
    try{
        const categoria = await criarCategoria(nome);
        res.status(201).json(categoria);
    }
    catch(error){
        res.status(500).json({error: error.message});
    }
}

const updateCategoriaHandler = async(req, res) => {
    const id_categoria = parseInt(req.params.id_categoria);
    const{ nome } = req.body;
    if(!nome){
        return res.status(400).json({error: "Nome é obrigatório"});
    }
    try{
        const categoria = await atualizarCategoria(id_categoria, nome);
        res.status(200).json(categoria);
    }
    catch(error){
        if(error.message === 'Categoria não encontrada'){
            return res.status(404).json({error: error.message});
        }
        res.status(500).json({error: error.message || "Erro ao atualizar categoria"});
    }
}

const deleteCategoriaHandler = async(req, res) => {
    const id_categoria = parseInt(req.params.id_categoria);
    try{
        await deletarCategoria(id_categoria);
        res.status(204).send();
    }
    catch(error){
        if(error.message === 'Categoria não encontrada'){
            return res.status(404).json({error: error.message});
        }
        res.status(500).json({error: error.message || "Erro ao deletar categoria"});
    }
}

module.exports = {getAllCategoriasHandler, getCategoriaByIdHandler, addCategoriaHandler, updateCategoriaHandler, deleteCategoriaHandler};