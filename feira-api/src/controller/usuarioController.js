const{ getAllUsuariosHandler,getUsuarioById,addUsuarioHandler, updateUsuario,deleteUsuario} = require('../models/usuarioModel');


const getAllUsuariosHandler = async(req, res) =>{
    try{
        const usuarios = await getAllUsuarios();
        res.status(200).json(usuario);
    }

    catch(error){
        res.status(500).json({error: error.message || "Erro ao buscar usuarios"});
    }

}

const getUsuarioByIdHandler = async(req, res) => {
    const id = parseInt(req.params.id_usuario);

    try{
        const usuario = await getUsuarioById(id);

        if(!usuario){
            return res.status(404).json({error: "Usuario não encontrado"});
        }

        res.status(200).json(usuario);
    }

    catch(error){
        res.status(500).json({error: "Erro ao buscar usuario"});
    }   

}

const addUsuarioHandler = async(req, res) => {

    const{nome, data_nascimento, email, senhaHash, telefone, cidade, bairro} = req.body;

    if(!nome){
        return res.status(400).json({error: "Nome é obrigatório"});
    }

    try{
        const usuario = await addUsuario(nome, data_nascimento, email, senhaHash, telefone, cidade, bairro);
        res.status(201).json(usuario);
    }

    catch(error){
        res.status(500).json({error: error.message});
    }

}

const updateUsuarioHandler = async(req, res) => {

    const id_usuario = parseInt(req.params.id_usuario);

    const{ nome, data_nascimento, email, senhaHash, telefone, cidade, bairro } = req.body;

    if(!nome){
        return res.status(400).json({error: "Nome é obrigatório"});
    }

    try{
        const usuario = await updateUsuario(id_usuario, nome, data_nascimento, email, senhaHash, telefone, cidade, bairro);

        res.status(200).json(usuario);
    }

    catch(error){
        if(error.message === 'Usuario não encontrado'){
            return res.status(404).json({error: "Usuario não encontrado"});
        }
        res.status(500).json({error: "Erro ao atualizar usuario"});
    }
}

const deleteUsuarioHandler = async(req, res) => {
    const id_usuario = parseInt(req.params.id_usuario);

    try{
        const usuario = await deleteUsuario(id_usuario);
        res.status(200).json({message: "Usuario deletado com sucesso"});
    }

    catch(error){
        if(error.message === 'Usuario não encontrado'){
            return res.status(404).json({error: "Usuario não encontrado"});
        }
        res.status(500).json({error: "Erro ao deletar usuario"});
    }
}

module.exports = {
    getAllUsuariosHandler,
    getUsuarioByIdHandler,
    addUsuarioHandler,
    updateUsuarioHandler,
    deleteUsuarioHandler
};