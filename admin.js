const tabelaProdutos = document.getElementById('tabelaProdutos');
const modalProduto = document.getElementById('modalProduto');
const formProduto = document.getElementById('formProduto');
const btnNovoProduto = document.getElementById('btnNovoProduto');
const btnCancelar = document.getElementById('btnCancelar');
const pesquisa = document.getElementById('pesquisa');

const API = 'http://localhost:3000';

let produtos = [];

async function carregarProdutos() {
    try {
        const resposta = await fetch(`${API}/listar`);

        if (!resposta.ok) {
            throw new Error('Erro ao buscar produtos');
        }

        produtos = await resposta.json();

        mostrarProdutos(produtos);

    } catch (erro) {
        console.error(erro);
        tabelaProdutos.innerHTML = '<tr><td colspan="7">Erro ao carregar produtos.</td></tr>';
    }
}

function mostrarProdutos(lista) {
    tabelaProdutos.innerHTML = '';

    if (lista.length === 0) {
        tabelaProdutos.innerHTML = '<tr><td colspan="7">Nenhum produto encontrado.</td></tr>';
        return;
    }

    lista.forEach((produto) => {
        const linha = document.createElement('tr');

        linha.innerHTML = `
            <td>${produto.id}</td>
            <td>${produto.nome}</td>
            <td>${produto.categoria}</td>
            <td>${produto.marca}</td>
            <td>${Number(produto.preco).toLocaleString('pt-BR', {
                style: 'currency',
                currency: 'BRL'
            })}</td>
            <td>${produto.quantidade}</td>
            <td>
                <button onclick="editarProduto(${produto.id})">Editar</button>
                <button onclick="excluirProduto(${produto.id})">Excluir</button>
            </td>
        `;

        tabelaProdutos.appendChild(linha);
    });
}

btnNovoProduto.addEventListener('click', () => {
    formProduto.reset();

    document.getElementById('id').value = '';
    document.getElementById('tituloModal').textContent = 'Novo produto';

    modalProduto.showModal();
});

btnCancelar.addEventListener('click', () => {
    modalProduto.close();
});

formProduto.addEventListener('submit', async (evento) => {
    evento.preventDefault();

    const id = document.getElementById('id').value;

    const produto = {
        nome: document.getElementById('nome').value,
        categoria: document.getElementById('categoria').value,
        descricao: document.getElementById('descricao').value,
        marca: document.getElementById('marca').value,
        preco: Number(document.getElementById('preco').value),
        quantidade: Number(document.getElementById('quantidade').value),
        url_imagem: document.getElementById('url_imagem').value,
        data_lancamento: document.getElementById('data_lancamento').value || null,
        condicao: document.getElementById('condicao').value,
        destaque: document.getElementById('destaque').value === '1'
    };

    const endereco = id
        ? `${API}/atualizar/${id}`
        : `${API}/cadastrar`;

    const metodo = id ? 'PUT' : 'POST';

    try {
        const resposta = await fetch(endereco, {
            method: metodo,
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(produto)
        });

        const resultado = await resposta.json();

        if (!resposta.ok) {
            throw new Error(resultado.erro || 'Erro ao salvar produto');
        }

        alert(resultado.mensagem);

        modalProduto.close();
        formProduto.reset();

        carregarProdutos();

    } catch (erro) {
        alert(erro.message);
    }
});

async function editarProduto(id) {
    const produto = produtos.find((item) => item.id === id);

    if (!produto) {
        return;
    }

    document.getElementById('id').value = produto.id;
    document.getElementById('nome').value = produto.nome;
    document.getElementById('categoria').value = produto.categoria;
    document.getElementById('descricao').value = produto.descricao;
    document.getElementById('marca').value = produto.marca;
    document.getElementById('preco').value = produto.preco;
    document.getElementById('quantidade').value = produto.quantidade;
    document.getElementById('url_imagem').value = produto.url_imagem;
    document.getElementById('data_lancamento').value =
        produto.data_lancamento ? produto.data_lancamento.substring(0, 10) : '';
    document.getElementById('condicao').value = produto.condicao;
    document.getElementById('destaque').value = produto.destaque ? '1' : '0';

    document.getElementById('tituloModal').textContent = 'Editar produto';

    modalProduto.showModal();
}

async function excluirProduto(id) {
    const confirmar = confirm('Tem certeza que deseja excluir este produto?');

    if (!confirmar) {
        return;
    }

    try {
        const resposta = await fetch(`${API}/deletar/${id}`, {
            method: 'DELETE'
        });

        const resultado = await resposta.json();

        if (!resposta.ok) {
            throw new Error(resultado.erro || 'Erro ao excluir produto');
        }

        alert(resultado.mensagem);

        carregarProdutos();

    } catch (erro) {
        alert(erro.message);
    }
}

pesquisa.addEventListener('input', () => {
    const termo = pesquisa.value.toLowerCase();

    const filtrados = produtos.filter((produto) =>
        produto.nome.toLowerCase().includes(termo)
    );

    mostrarProdutos(filtrados);
});

carregarProdutos();