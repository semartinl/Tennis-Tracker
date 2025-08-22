export class Player{
    #errors
    constructor(name, id, points = 0, games = 0, sets = 0) {
        this.name = name;
        this.id = id;
        this.points = points;
        this.games = games;
        this.sets = sets;
        this.#errors = new Map({unforced: 0, forced: 0, doubleFaults: 0});
    }

    reset() {
        this.points = 0;
        this.games = 0;
        this.sets = 0;
    }
    addPoint() {
        this.points++;
    }
    addGame() {
        this.games++;
    }
    addSet() {
        this.sets++;
    }
    get errors() {
        return this.#errors;
    }
    addError(type) {
        if (this.#errors.has(type)) {
            this.#errors.set(type, this.#errors.get(type) + 1);
        } else {
            console.error(`Error type ${type} does not exist.`);
        }
    }
    equals(otherPlayer) {
        return this.id === otherPlayer.id;
    }

}