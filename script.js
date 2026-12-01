const listaProdutos = document.getElementById('lista-produtos');

async function carregarProdutos() {
    try {
        const resposta = await fetch('http://localhost:3000/listar');

        if (!resposta.ok) {
            throw new Error('Erro ao buscar produtos');
        }

        const produtos = await resposta.json();

        listaProdutos.innerHTML = '';

        produtos.forEach((produto) => {
            const card = document.createElement('div');

            card.classList.add('produto-card');

            card.innerHTML = `
                <img src="${produto.url_imagem}" alt="${produto.nome}">

                <div class="produto-info">
                    <span>${produto.categoria}</span>

                    <h3>${produto.nome}</h3>

                    <p>${produto.descricao}</p>

                    <h4>
                        ${Number(produto.preco).toLocaleString('pt-BR', {
                            style: 'currency',
                            currency: 'BRL'
                        })}
                    </h4>

                    <p>Estoque: ${produto.quantidade} unidades</p>
                </div>
            `;

            listaProdutos.appendChild(card);
        });

    } catch (erro) {
        console.error('Erro:', erro);
        listaProdutos.innerHTML = '<p>Não foi possível carregar os produtos.</p>';
    }
}

carregarProdutos();