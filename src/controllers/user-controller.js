const userService = require('../services/user.service');

const createUser = async (req, res) => {
    try {
        const { nome, email } = req.body;

        if (!nome || !email) {
            return res.status(400).json({ error: 'Nome e email são obrigatórios' });
        }

        const user = await userService.createUser(nome, email);
        return res.status(201).json(user);

    } catch (error) {
        return res.status(500).json({ error: 'Erro interno do servidor' });
    }
};

const getAllUsers = async (req, res) => {
    try {
        const users = await userService.getAllUsers();
        return res.status(200).json(users);
    } catch (error) {
        return res.status(500).json({ error: 'Erro interno do servidor' });
    }
};

const updateUser = async (req, res) => {
    try {
        const { id } = req.params;
        const { nome, email } = req.body;

        if (!nome || !email) {
            return res.status(400).json({ error: 'Nome e email são obrigatórios' });
        }

        const updated = await userService.updateUser(id, nome, email);

        if (updated === 0) {
            return res.status(404).json({ error: 'Usuário não encontrado' });
        }

        return res.status(200).json({ message: 'Usuário atualizado com sucesso' });

    } catch (error) {
        return res.status(500).json({ error: 'Erro interno do servidor' });
    }
};

const deactivateUser = async (req, res) => {
    try {
        const { id } = req.params;

        const updated = await userService.deactivateUser(id);

        if (updated === 0) {
            return res.status(404).json({ error: 'Usuário não encontrado' });
        }

        return res.status(200).json({ message: 'Usuário desativado com sucesso' });

    } catch (error) {
        return res.status(500).json({ error: 'Erro interno do servidor' });
    }
};

module.exports = {
    createUser,
    getAllUsers,
    updateUser,
    deactivateUser
};