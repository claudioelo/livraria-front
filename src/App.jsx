import CardLivro from "./CardLivro";

function App() {
  return (
    <div>
      <h1> Livraria XYZ</h1>
      <CardLivro titulo="As Aventuras de Sally" autor="A. Writer" preco={39.90} />
      <CardLivro titulo="A Cozinha do Dave" autor="D. Chef" preco={29.50} />
    </div>
  );
}

export  default App;