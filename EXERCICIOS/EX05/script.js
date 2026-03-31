var itensLista = document.getElementsByTagName("li");

//PrimeiroCurso
document.getElementById("btnPrimeiroCurso").addEventListener("click", function(){
    document.getElementById("resultado1").value=itensLista[0].textContent
});

//Segundo Curso
document.getElementById("btnSegundoCurso").addEventListener("click", function(){
    document.getElementById("resultado2").value=itensLista[1].textContent
});

//Terceiro Curso
document.getElementById("btnTerceiroCurso").addEventListener("click", function(){
    document.getElementById("resultado3").value=itensLista[2].textContent
});

//Todas
document.getElementById("btnTodosCursos").addEventListener("click", function(){
var todosItens = document.querySelectorAll("li");
var texto = [];
todosItens.forEach(function(item) {
    texto.push(item.textContent);
});

document.getElementById("inputTodasDisciplinas").value=texto.join(", ")
});