const imagens = document.querySelectorAll(".imagens-carosel img");
const caixaTextos = document.querySelectorAll(".caixa-texto");
const setaDireita = document.querySelector(".direita");
const setaEsquerda = document.querySelector(".esquerda");

let contagemIndex = 0;

function atualizaSeta() {
  if (contagemIndex === 0) {
    setaEsquerda.classList.add("desativada");
    setaEsquerda.disabled = true;
  } else {
    setaEsquerda.classList.remove("desativada");
    setaEsquerda.disabled = false;
  }
  if (contagemIndex === imagens.length - 1) {
    setaDireita.classList.add("desativada");
    setaDireita.disabled = true;
  } else {
    setaDireita.classList.remove("desativada");
    setaDireita.disabled = false;
  }
}

function mostrarSlide(index) {
  imagens.forEach((img) => img.classList.remove("ativada"));
  console.log(imagens);

  caixaTextos.forEach((caixa) => caixa.classList.remove("ativada"));
  imagens[index].classList.add("ativada");
  caixaTextos[index].classList.add("ativada");
}

function proximoSlide() {
  if (contagemIndex < imagens.length - 1) {
    contagemIndex++;
    mostrarSlide(contagemIndex);
    atualizaSeta();
  }
}

function slideAnterior() {
  if (contagemIndex > 0) {
    contagemIndex--;
    mostrarSlide(contagemIndex);
    atualizaSeta();
  }
}

setaDireita.addEventListener("click", proximoSlide);
setaEsquerda.addEventListener("click", slideAnterior);
