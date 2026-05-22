/** desenvolvendo o javascript
 * aqui a gente vai fazer a comunicação da pagina com o php
 * e alterar elementos chave na nossa pagina principal
 */

// declarando aas variaveis const
// lembrando que as consts são permanentes

const form = document.getElementById("formObjeto");
const mensagem = document.getElementById("mensagem");
const listaRegistros = document.getElementById("listaRegistros");
const totalRegistros = document.getElementById("totalRegistros");
const btnAtualizar = document.getElementById("btnAtualiza");

const botoesFiltro = document.querySelectorAll(".filtro"); //pegar os botoes 
// de filtros

//declarar recebem instruções vindas da página.
let registros = []; //Array (uma coleção de registros)
let filtroAtual = "todos";

//funções - functions - def
function mostrarMensagem(texto, tipo) {
    /*essa função irá substituir ou incluir o texto da mensagem*/
    mensagem.textContent = texto;
    mensagem.className = `mensagem $(tipo)`;
}

//apagar a mensagem com o tempo...
function limparMensagemDepois() {
    setTimeout(() => {
        mensagem.textContent = "";
        mensagem.className = "mensagem";
    }, 4500); /* limpa a mensagem e volta ao estado
    original depois de 4500 milisegundos (4 segundos e meio)
    */
    // comentario de uma linha
    /**
     * bloco de comentario
     */
    /* tambem é um bloco de comentario */
}
/**
 * formato de data americano (ISO) YYYY-mm-dd
 */
function formatarData(dataISO) {

    if (!dataISO) return "data nao informada";
    const partes = dataISO.split("-");

    if (partes.leaght !== 3) {
        return "data invalida";
    } else {
        return `${partes[2]}/${partes[1]}/${partes[0]}`;
    }

}

function renderizarRegistros() {
    /*aqui vamos tratar o filtro*/
    const registrosFiltrados = filtroAtual === "todos" ?
        registros : registros.filter((item) => item.tipo === filtroAtual);
    /* atualizar o filtro */
    totalRegistros.textcontent = registros.length;

    listaRegistros.innerHTML = "";

    if (registrosFiltrados.leaght === 0) {
        listaRegistros.innerHTML = "<p>0 registros encontrados</p>";
        return //toda vez galera que eu dou um return, a função encerra
    }
    /* para cada item, vou criar um div*/
    registradosFiltrados.forEach((item) => {
        const div = document.createElement("div");
        div.className = "item";

        div.innerHTML = `
      <div class="item"-img> $(iconeDoObjeto(item.objeto)}</div>
      <div>
       <div class = "tag $(escaparHTML(item.tipo)}>$(escaparHTML(item.tipo).toUpperCase()}
       </div>
       <h3>$(escaparHTML(item.objeto)}</h3>
       <p>stong>Local:</strong> $(escaparHTML(iten.local)}</p>
       <p><strong>data:</strong> $(formatarData(escaparHTML(item.data))}</p>
       <p><strong>Descrição:</strong $(espacarHTML(item.descricao)}</p>
      </div>
      `;

        /*adicionar a div como um filho*/
        listaRegistros.appendChild(div);
    });

}
async function carregarRegistros() {
    try {
        const resposta = await fetch("listaRegistros.php", {
            method: "get"
            cache: "no-store"
        });
        if (!resposta.ok) {
            throw new Error("erro ao carregar");
        }
        const dados = await fetch("listar.json");
    } catch (error) {

    }
}
