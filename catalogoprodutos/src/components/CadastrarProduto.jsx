import { useState } from "react";
import styles from "./CadastrarProduto.module.css"

export default function CadastrarProduto({ setProdutos }) {
    // Esses estados são temporários.
    // Eles guardam só o que o usuário está digitando no formulário.
    const [nome, setNome] = useState("");
    const [preco, setPreco] = useState("");
    const [descricao, setDescricao] = useState("");

    function addProduto(e) {
        e.preventDefault()
        if(nome.length === 0) return alert("nome nao pode estar vazio")
        if(preco.length === 0) return alert("preco nao pode estar vazio")
        if(descricao.length === 0) return alert("descricao nao pode estar vazia")
            
        // Criamos um objeto com as informações digitadas pelo usuário
        const novoProduto = {
            id: Date.now(),
            nome: nome,
            preco: preco,
            descricao: descricao,
        };

        // Aqui adicionamos o novo produto dentro da lista que está no App
        setProdutos((produtosAntigos) => [...produtosAntigos, novoProduto])

        // Depois de cadastrar, limpamos os campos
        setNome("")
        setPreco("")
        setDescricao("")
    }

    return (
        <form className={styles.container_inputs}>
            <div className={styles.container_item_input}>
                <label>Nome</label>
                <input
                    type="text"
                    placeholder="Entre com o nome do Produto"
                    value={nome}
                    onChange={(e) => setNome(e.target.value)}
                />
            </div>

            <div className={styles.container_item_input}>
                <label>Preço</label>
                <input
                    type="text"
                    placeholder="Entre com o preço do Produto"
                    value={preco}
                    onChange={(e) => setPreco(e.target.value)}
                />
            </div>

            <div className={styles.container_item_input}>
                <label>Descrição</label>
                <input
                    type="text"
                    placeholder="Entre com a descrição do Produto"
                    value={descricao}
                    onChange={(e) => setDescricao(e.target.value)}
                />
            </div>

            {/* Aqui não usamos addProduto(), porque com parênteses a função executa sozinha */}
            <button onClick={addProduto}>Adicionar produto</button>
        </form>
    );
}