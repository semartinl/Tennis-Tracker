
export class Match {
    constructor(player1, player2, configuration = "basic") {
        if (!(player1 instanceof Player) || !(player2 instanceof Player)) {
            throw new Error("Both players must be instances of Player class.");
        }
        if (player1.id === player2.id) {
            throw new Error("Players must have different IDs.");
        }
        this.player1 = player1;
        this.player2 = player2;
        this.currentSet = 1;
        this.currentGame = 0;
        this.currentServer = player1; // Player who serves first
        this.matchStarted = false; // Flag to indicate if the match has started
        this.configuration = {
            difficulty: "basic", // Default difficulty
            sets: 3, // Default number of sets
            games: 6, // Default number of games per set
            tiebreak: true // Default to allow tiebreaks
        };
    }

    reset() {
        this.player1.reset();
        this.player2.reset();
        this.currentSet = 1;
        this.currentGame = 0;
        this.currentServer = this.player1; // Reset server to player1
    }

    switchServer() {
        this.currentServer = (this.currentServer === this.player1) ? this.player2 : this.player1;
    }
    addPoint(player) {
        if (player.equals(this.player1)) {
            this.player1.addPoint();
        } else if (player === this.player2) {
            this.player2.addPoint();
        } else {
            console.error("Invalid player.");
        }
    }
    addGame(player) {
        if (player.equals(this.player1)) {
            this.player1.addGame();
        } else if (player.equals(this.player2)) {
            this.player2.addGame();
        } else {
            console.error("Invalid player.");
        }
        this.currentGame++;
    }
    addSet(player) {
        if (player.equals(this.player1)) {
            this.player1.addSet();
        } else if (player.equals(this.player2)) {
            this.player2.addSet();
        } else {
            console.error("Invalid player.");
        }
        this.currentSet++;
        this.currentGame = 0; // Reset game count for the new set
    }


}

let botonAddPlayer = document.getElementById("addPlayer");
let botonAddPointPlayer1 = document.getElementById("add-point-1");
let botonAddPointPlayer2 = document.getElementById("add-point-2");

botonAddPointPlayer1.addEventListener("click", (event)=>{
    event.preventDefault()

    let puntos = document.getElementsByClassName("puntos player1")[0]

    switch(puntos.textContent){
        case "0":
            puntos.innerText = "15";
            break;
        case "15":

            puntos.innerText = "30";
            break;
        case "30":
            puntos.innerText = "40";
            break;
        case "40":
            puntos.innerText = "0";
            //Se agrega el juego al jugador 
            break;
        default:
            console.error("Unexpected point value: " + puntos.textContent);
            break;
    }

})
botonAddPointPlayer2.addEventListener("click", (event)=>{
    event.preventDefault()

    let puntos = document.getElementsByClassName("puntos player2")[0]

    switch(puntos.textContent){
        case "0":
            puntos.innerText = "15";
            break;
        case "15":

            puntos.innerText = "30";
            break;
        case "30":
            puntos.innerText = "40";
            break;
        case "40":
            puntos.innerText = "0";
            //Se agrega el juego al jugador 
            break;
        default:
            console.error("Unexpected point value: " + puntos.textContent);
            break;
    }

})