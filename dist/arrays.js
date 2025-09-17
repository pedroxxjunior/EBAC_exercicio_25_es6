"use strict";

var boletinho = ['Carlos', 'bruna', 'Gabriel', 'Pedro', 'Patrick', 'Maria'];
var notaDoAlunos = [8.0, 4.5, 9.5, 7.0, 5.5, 6.0];
var alunoNotaFinal = boletinho.map(function (aluno, índice) {
  aluno = {
    nome: aluno,
    nota: notaDoAlunos[índice]
  };
  return aluno;
});
var alunosAprovados = alunoNotaFinal.filter(function (aluno) {
  return aluno.nota >= 6.0;
});
console.log(alunosAprovados);