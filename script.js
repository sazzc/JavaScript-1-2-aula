function Inscricao(){

let inputFesta = document.getElementById("inputFesta");

let Festa = inputFesta.value;

let ListaDePresenca = document.getElementById("ListaDePresenca")

let novoItem = document.createElement ("li")

novoItem.textContent = Festa;

ListaDePresenca.appendChild(novoItem);

let mensagem = "Você foi registrado com sucesso!";
document.getElementById("mensagem").textContent = mensagem;

inputFesta.value ="";

}

