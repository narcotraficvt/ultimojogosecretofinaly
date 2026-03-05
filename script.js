// ===============================
// CONFIGURAÇÃO DO JOGO
// ===============================

const nomeUser = localStorage.getItem("nomeUser");
const nivel = localStorage.getItem("nivel");

const configuracaoNivel = {
    facil: { max: 10, limite: 3 },
    medio: { max: 50, limite: 5 },
    dificil: { max: 100, limite: 7 },
    insano: { max: 1000, limite: 3 }
};

const config = configuracaoNivel[nivel] || configuracaoNivel.facil;

let numeroSecreto = Math.floor(Math.random() * config.max) + 1;
let tentativas = 0;
let jogoAtivo = true;

console.log("Número secreto:", numeroSecreto);

// ===============================
// ELEMENTOS
// ===============================

const msg = document.getElementById("batata");
const img = document.getElementById("cabra");
const input = document.getElementById("chute");

const acerto = document.getElementById("acerto");
const erro = document.getElementById("erro");
const load = document.getElementById("load");
const gameover = document.getElementById("gameover");

// ===============================
// FUNÇÕES AUXILIARES
// ===============================


function tocarAudio(audio){
    if(audio){
        audio.currentTime = 0;
        audio.play();
    }
}

function atualizarMensagem(texto){
    if(msg) msg.innerText = texto;
}

function atualizarImagem(url){
    if(img) img.src = url;
}

// ===============================
// TELA INICIAL
// ===============================

function iniciaJogo(){

    const nome = document.getElementById("nomeUser").value;
    const nivelSelecionado = document.getElementById("nivel").value;

    localStorage.setItem("nomeUser", nome);
    localStorage.setItem("nivel", nivelSelecionado);

    window.location.href = "game.html";
}

// ===============================
// INICIAR RODADA
// ===============================

function start(){

    if(!jogoAtivo) return;

    atualizarMensagem(`${nomeUser} aguardando resultado...`);
    atualizarImagem("https://media.tenor.com/hEMp7BGBh5cAAAAM/miranha-miranha-noted.gif");

    tocarAudio(load);

    setTimeout(verificarResultado, 4000);
}

// ===============================
// VERIFICAR RESULTADO
// ===============================

function verificarResultado(){

    if(load){
        load.pause();
        load.currentTime = 0;
    }

    const palpite = parseInt(input.value);

    if(isNaN(palpite)){
        atualizarMensagem("Digite um número válido!");
        atualizarImagem("https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-TWdmBIAmR2-AyBHEWRejjcLSYwifz2-2BQ&s");
        tocarAudio(erro);
       
         return;
    }

    tentativas++;

    // ACERTO
    if(palpite === numeroSecreto){

        atualizarMensagem(`${nomeUser} acertou em ${tentativas} tentativa(s)! 🔥`);
        atualizarImagem("https://media.tenor.com/mAochnuxQ1QAAAAM/wolf-dance.gif");

        tocarAudio(acerto);

        jogoAtivo = false;
        return;
    }

    // GAME OVER
    if(tentativas >= config.limite){


        atualizarMensagem(`Game Over, ${nomeUser}! O número era ${numeroSecreto}`);

        atualizarImagem("https://media2.giphy.com/media/v1.Y2lkPTZjMDliOTUyMGk1cXB5cm5iN3RsY3Fmem96bHl4MmEwaDNmbXkza3d4aG1mZnJzeiZlcD12MV9naWZzX3NlYXJjaCZjdD1n/VZXJyfOqpvuiIw3oJM/200.gif");

        tocarAudio(gameover);

        jogoAtivo = false;
        return;
    }

    // DICAS
     if(load){
        load.pause();
        load.currentTime = 0;
    }
    if(palpite < numeroSecreto){
        atualizarMensagem("O número é MAIOR");
    } else {
        atualizarMensagem("O número é MENOR");
    }

    atualizarImagem("https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcShgvz0hifHajYG6DAa5xe-pqy3hlAN7Fy6WQ&s");

    tocarAudio(erro);
    
}

// ===============================
// RESET
// ===============================

function reset(){
    window.location.reload();
}