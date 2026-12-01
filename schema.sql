CREATE DATABASE IF NOT EXISTS db_vpmultimarcas;
USE db_vpmultimarcas;
CREATE TABLE produtos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    categoria VARCHAR(50) NOT NULL,
    descricao TEXT NOT NULL,
    marca VARCHAR(100) NOT NULL,
    preco DECIMAL(10,2) NOT NULL,
    quantidade INT NOT NULL,
    url_imagem TEXT NOT NULL,
    data_lancamento DATE,
    condicao VARCHAR(10) NOT NULL,
    destaque BOOLEAN DEFAULT FALSE,
    data_cadastro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
INSERT INTO produtos
(nome, categoria, descricao, marca, preco, quantidade, url_imagem, data_lancamento, condicao, destaque)
VALUES
('PlayStation 5', 'Consoles', 'Console de videogame da Sony.', 'Sony', 3499.90, 10, 'https://placehold.co/300x200', '2024-01-15', 'Novo', TRUE),

('Controle Xbox', 'Acessórios', 'Controle sem fio para Xbox.', 'Microsoft', 399.90, 15, 'https://placehold.co/300x200', '2024-02-10', 'Novo', TRUE),

('Funko Pop Spider-Man', 'Colecionáveis', 'Boneco colecionável do Homem-Aranha.', 'Funko', 129.90, 20, 'https://placehold.co/300x200', '2023-08-20', 'Novo', FALSE),

('Camiseta Naruto', 'Roupas', 'Camiseta estampada do anime Naruto.', 'Geek Store', 79.90, 30, 'https://placehold.co/300x200', '2024-03-05', 'Novo', FALSE),

('Teclado Gamer RGB', 'Acessórios', 'Teclado gamer com iluminação RGB.', 'Redragon', 249.90, 12, 'https://placehold.co/300x200', '2024-04-12', 'Novo', TRUE);