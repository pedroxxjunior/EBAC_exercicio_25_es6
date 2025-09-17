const boletinho = ['Carlos', 'bruna', 'Gabriel', 'Pedro', 'Patrick', 'Maria'];

const notaDoAlunos = [8.0, 4.5, 9.5, 7.0, 5.5, 6.0]

const alunoNotaFinal = boletinho.map((aluno, índice) => {
    aluno = {
        nome: aluno,
        nota: notaDoAlunos[índice]
    }
    return aluno;
})

const alunosAprovados = alunoNotaFinal.filter((aluno) => {
    return aluno.nota >= 6.0;
})

console.log(alunosAprovados)