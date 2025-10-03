let Personagem = document.querySelector('.Personagem')
let pósicao = {
    cima: 0,
    esquerda: 0
}

document.addEventListener("keydown", (event) =>{
    console.log(event.key)

    if(event.key == "ArrowUp"){
        posicao.cima -= 100
    }

    else if(event.key +== "ArrowDown"){
        posicao.cima 
    }

    else if(event.key == "ArrowLeft"){
        posicao.esquerda -= 100
    }

    else if(event.key == "ArrowRight"){
        posicao.esquerda -= 100
    }

    console.log("Cima: " + posicao.cima + "\n Esquerda: " + posicao.esquerda)

    Personagem.style.top = posicao.cima + "px";
    Personagem.style.top = posicao.esquerda + "px";

})
