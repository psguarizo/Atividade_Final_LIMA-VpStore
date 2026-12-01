const express = require('express');
const cors = require('cors');
const mysql = require('mysql2');

const app = express();

app.use(cors());
app.use(express.json());

const conexao = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'db_vpmultimarcas'
});

conexao.connect((erro) => {
    if (erro) {
        console.log('Erro ao conectar ao banco:', erro);
        return;
    }

    console.log('Conectado ao banco de dados!');
});

app.get('/listar', (req, res) => {
    const sql = 'SELECT * FROM produtos';

    conexao.query(sql, (erro, resultados) => {
        if (erro) {
            return res.status(500).json({ erro: 'Erro ao listar produtos' });
        }

        res.status(200).json(resultados);
    });
});

app.post('/cadastrar', (req, res) => {
    const {
        nome,
        categoria,
        descricao,
        marca,
        preco,
        quantidade,
        url_imagem,
        data_lancamento,
        condicao,
        destaque
    } = req.body;

    if (!nome || !categoria || !descricao || !marca || !url_imagem || !condicao ||
        preco === undefined || quantidade === undefined) {
        return res.status(400).json({ erro: 'Preencha todos os campos obrigatórios!' });
    }

    if (Number(preco) < 0 || !Number.isFinite(Number(preco))) {
        return res.status(400).json({ erro: 'Preço inválido!' });
    }

    if (!Number.isInteger(Number(quantidade)) || Number(quantidade) < 0) {
        return res.status(400).json({ erro: 'Quantidade inválida!' });
    }

    const sql = `INSERT INTO produtos
    (nome, categoria, descricao, marca, preco, quantidade, url_imagem, data_lancamento, condicao, destaque)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;

    const valores = [
        nome, categoria, descricao, marca, preco, quantidade,
        url_imagem, data_lancamento || null, condicao, destaque ? 1 : 0
    ];

    conexao.query(sql, valores, (erro, resultado) => {
        if (erro) {
            return res.status(500).json({ erro: 'Erro ao cadastrar produto' });
        }

        res.status(201).json({ mensagem: 'Produto cadastrado com sucesso!', id: resultado.insertId });
    });
});

app.put('/atualizar/:id', (req, res) => {
    const { id } = req.params;

    const {
        nome,
        categoria,
        descricao,
        marca,
        preco,
        quantidade,
        url_imagem,
        data_lancamento,
        condicao,
        destaque
    } = req.body;

    if (!nome || !categoria || !descricao || !marca || !url_imagem || !condicao ||
        preco === undefined || quantidade === undefined) {
        return res.status(400).json({ erro: 'Preencha todos os campos obrigatórios!' });
    }

    if (!Number.isFinite(Number(preco)) || Number(preco) < 0) {
        return res.status(400).json({ erro: 'Preço inválido!' });
    }

    if (!Number.isInteger(Number(quantidade)) || Number(quantidade) < 0) {
        return res.status(400).json({ erro: 'Quantidade inválida!' });
    }

    const sql = `UPDATE produtos SET
        nome = ?, categoria = ?, descricao = ?, marca = ?,
        preco = ?, quantidade = ?, url_imagem = ?,
        data_lancamento = ?, condicao = ?, destaque = ?
        WHERE id = ?`;

    const valores = [
        nome, categoria, descricao, marca, preco, quantidade,
        url_imagem, data_lancamento || null, condicao,
        destaque ? 1 : 0, id
    ];

    conexao.query(sql, valores, (erro, resultado) => {
        if (erro) {
            return res.status(500).json({ erro: 'Erro ao atualizar produto' });
        }

        if (resultado.affectedRows === 0) {
            return res.status(404).json({ erro: 'Produto não encontrado!' });
        }

        res.status(200).json({ mensagem: 'Produto atualizado com sucesso!' });
    });
});

app.delete('/deletar/:id', (req, res) => {
    const { id } = req.params;

    const sql = 'DELETE FROM produtos WHERE id = ?';

    conexao.query(sql, [id], (erro, resultado) => {
        if (erro) {
            return res.status(500).json({ erro: 'Erro ao deletar produto' });
        }

        if (resultado.affectedRows === 0) {
            return res.status(404).json({ erro: 'Produto não encontrado!' });
        }

        res.status(200).json({ mensagem: 'Produto deletado com sucesso!' });
    });
});

app.listen(3000, () => {
    console.log('Servidor rodando na porta 3000');
});