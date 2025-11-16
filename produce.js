class Produce {
    #name;
    #location;
    #type;
    #distance;

    constructor(n, l, t, d) {
        if (n.length === 0 || l.length === 0 || t.length === 0 || d < 0) {
            throw new Error("Invalid Parameter(s)");
        }
        this.#name = n;
        this.#location = l;
        this.#type = t;
        this.#distance = d;
    }

    getName() {
        return this.#name;
    }

    getLocation() {
        return this.#location;
    }

    getDist() {
        return this.#distance;
    }

    getType() {
        return this.#type;
    }

    getLoc() {
        return this.#type;
    }
}