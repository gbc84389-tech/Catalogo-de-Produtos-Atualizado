import styles from "./MostrarProduto.module.css"

export default function MostrarProduto({ produtos }) {
  return (
    <>
      {/* O map percorre a lista de produtos e mostra cada produto na tela */}
      {produtos.map((produto, index) => (
        <div key={index.id} className={styles.container_item_produto}>
          <img src="https://placehold.co/80x80/ADEEC5/png" alt="" />
          <h2>{produto.nome}</h2>
          <h3>{produto.preco}</h3>
          <p>{produto.descricao}</p>
        </div>
      ))}
    </>
  );
}