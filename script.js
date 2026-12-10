const nome = document.querySelector(".nome")
const personagem = document.querySelector(".personagem")

const musica = document.querySelector(".musica");
const botao = document.querySelector(".botaomusica");

function avatar(namepersonagem, imagempersonagem) {

    nome.src = namepersonagem
    personagem.src = imagempersonagem
}

function botaomusica() {

    if (musica.paused) {
        musica.play();
        botao.textContent = "🔈 Pausar Música";
    } else {
        musica.pause();
        botao.textContent = "🔊 Tocar Música";
    }

}

function lerfoto(foto) {
    const arquivo = foto.files[0];
    if (!arquivo) {
        return;
    }
    
    const imgvoce = URL.createObjectURL(arquivo);
    
    personagem.src = imgvoce;
    nome.src = "Img/nomes/voce.png";
}

botao.addEventListener("click", botaomusica)

const layout = document.querySelector(".layout");

function ajustarLayout() {

    const larguraTela = window.innerWidth;
    const alturaTela = window.innerHeight;

    const escala = Math.min(
        larguraTela / 1360,
        alturaTela / 768,
        1
    );

    layout.style.transform = `scale(${escala})`;

    layout.style.left =
        `${(larguraTela - 1360 * escala) / 2}px`;

    layout.style.top =
        `${(alturaTela - 768 * escala) / 2}px`;
}

window.addEventListener("resize", ajustarLayout);

ajustarLayout();

/*

-const: cria uma variável cujo valor não pode ser reatribuído.
-document.querySelector(): procura um elemento dentro do HTML.
-#musica: procura um elemento que tenha o ID musica.
-#botaoMusica: procura um elemento que tenha o ID botaoMusica.
- botaomusica(): representa o botão selecionado anteriormente.
- addEventListener: fica esperando um evento acontecer.
- "click": significa que o evento será um clique.
- () =>: representa uma função que será executada quando o botão for clicado.
-Em outras palavras:
Quando alguém clicar no botão, execute o código que está dentro dele.

*/



/*
        Resumo dos comandos
 Código      	            Significado
-const	                    Cria uma variável constante
-document.querySelector()	Seleciona um elemento HTML
-addEventListener()        	Detecta eventos
-"click"	                Detecta um clique
-if	                        Cria uma condição
-else                     	Executa outra possibilidade
-.paused                 	Verifica se o áudio está pausado
-.play()	                Toca a música
-.pause()	                Pausa a música
-.textContent	            Altera o texto de um elemento
*/