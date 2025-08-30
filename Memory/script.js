const board = document.getElementById("board")
const restartBtn = document.getElementById("restart-btn")

const cardsArray = ["❤️" , "❤️" , "😘", "😘", "😶‍🌫️", "😶‍🌫️", "😎", "😎","🥱","🥱", "😒", "😒", "🥶", "🥶", "👻", "👻"]


let flippedCards =[]
let matchedCards = []
let lockBoard = false

function shuffeCards(){
    let shuffeArray = [...cardsArray]

    for (let i = shuffeArray.length - 1; i > 0; i--){

        const j = Math.floor(Math.random()  * (i + 1))

        [shuffeArray[i], shuffeArray[j]] = [ shuffeArray[j], shuffeArray[i] ]

        
    }

    return shuffeArray 

}

function creatBoard(){
    board.innerHTML = ""
    const shuffeCards = shuffeCards()

    shuffeCards.array.forEach((card, index) => {
        const cardElement = document.createElement("div")
        cardElement.classList.add("card")
        cardElement.dataset.card = card
        cardElement.dataset.index = index

        cardElement.addEventListener("click", flipCard)
        board.appendChild(cardElement)
        
    });
}

creatBoard()

