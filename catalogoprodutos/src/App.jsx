import { useEffect, useState } from "react"
import styles from "./App.module.css"
import CadastrarProduto from "./components/CadastrarProduto"
import MostrarProduto from "./components/MostrarProduto"

function App() {
  // Esse estado guarda a lista principal de produtos.
  // Ele fica no App porque tanto o cadastro quanto a listagem precisam dele.
  const [produtos, setProdutos] = useState([])

  const produtosFake = [{
    nome: "Jogo Fake 1",
    preco: "182",
    descricao: "Jogo foda fake 2"
  },

  {
    nome: "Jogo Fake 2",
    preco: "201",
    descricao: "Jogo foda fake 2"
  },

  {
    nome: "Jogo Fake 3",
    preco: "190",
    descricao: "Jogo foda fake 3"
  }
  ]

  useEffect(() => {
    setTimeout(() => {
      setProdutos(produtosFake)
    }, (1))
  }, [])

  console.log(produtos)

  return (
    <>
      {produtos.length === 0 ? <div className={styles.container_span}></div> : <div className={styles.container_span}>Produtos</div>}
      {/* Envia a lista de produtos para o componente que vai mostrar na tela */}
      <div className={styles.container_P}>
        <div className={styles.container_produto}>
          <MostrarProduto produtos={produtos} />
        </div>
      </div>
      {/* Envia a função setProdutos para o componente de cadastro conseguir adicionar um novo produto */}
      <div className={styles.container_F}>
        <div className={styles.container_form}>
          <CadastrarProduto setProdutos={setProdutos} />
        </div>
      </div>
    </>
  )
}

export default App;