import {useState } from 'react';
import CardLivro from "./CardLivro";

function App() {

  const [quantidadeCarrinho, setQuantidadeCarrinho] = useState(0);

  
  function adicionarItem() {
    setQuantidadeCarrinho(quantidadeCarrinho + 1 );
  }
  
  
  return (
    <div>
      <h1> Livraria XYZ</h1>
      <p>🛒 Carrinho: {quantidadeCarrinho} itens</p>
      
      <button onClick={adicionarItem} style={{marginBottom: "16px" }}>
        Simular Adição de Livro (+1)
      </button>

      <CardLivro titulo="As Aventuras de Sally" autor="A. Writer" preco={39.90} />
      <CardLivro titulo="A Cozinha do Dave" autor="D. Chef" preco={29.50} />
    </div>
  );
}

export  default App;