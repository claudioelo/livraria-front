import {useState, useEffect } from 'react';
import CardLivro from "./CardLivro";

function App() {

  const [quantidadeCarrinho, setQuantidadeCarrinho] = useState(0);
  const [livros, setLivros] = useState([]);
  
  useEffect(() => {
    fetch('http://localhost:3000/livros')
      .then((res) => res.json())
      .then((dados) => {
        console.log('Livros recebidos da API: ', dados);
        setLivros(dados);
      })
      .catch((erro) => console.error('Erro ao conectar na API: ', erro));

  }, []);

  
  function adicionarItem() {
    setQuantidadeCarrinho(quantidadeCarrinho + 1 );
  }
  
  
  return (
    <div>
      <h1> Livraria XYZ</h1>
      <p>🛒 Carrinho: {quantidadeCarrinho} itens</p>
      <p>📚 Total de livros no catálogo: {livros.length}</p>
      
      <button onClick={adicionarItem} style={{marginBottom: "16px" }}>
        Simular Adição de Livro (+1)
      </button>

      <CardLivro titulo="As Aventuras de Sally" autor="A. Writer" preco={39.90} />
      <CardLivro titulo="A Cozinha do Dave" autor="D. Chef" preco={29.50} />
    </div>
  );
}

export  default App;