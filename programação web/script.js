const conteudo = document.getElementById('conteudo');
const botao = document.querySelector('.botao');

class personagem {
    constructor(imagem, nome, descrição, pontuação) {
        this.imagem = imagem;
        this.nome = nome;
        this.descrição = descrição;
        this.pontuação = 0;
    }
    adicionarPonto(pontos) {
        this.pontuação++;
    }
    resetarPontos(pontuação) {
        this.pontuação = 0;
    }
}
class questionario{
    constructor(perguntas){
        this.perguntas = perguntas;
        this.perguntaAtual = 0;
        this.pontuação = 0;
    }   
    pegarPerguntaAtual(){
        return this.perguntas[this.perguntaAtual];
    }
    avançarPergunta(){
        this.perguntaAtual++;
    }   
    temProximasPerguntas(){
        return this.perguntaAtual < this.perguntas.length;
    }
}
class quiz{
    constructor(questionario, personagens){
        this.questionario = questionario;
        this.personagens = personagens;
        this.indicePersonagem=0;
    }
}
iniciarJogo  (){ 
    this.personagens.forEach(p => p.resetarPontos());
    this.questionario.perguntaAtual = 0;
    this.questionario.pontuação = 0;
    this.mostrarPergunta();
        
    }
mostrarPergunta(){
    if(this.questionario.temProximasPerguntas()){
        const perguntaAtual = this.questionario.pegarPerguntaAtual();
        this.mostrarPergunta(perguntaAtual);
    }