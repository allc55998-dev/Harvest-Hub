class LocalProduce {
    constructor() {
        this.database = [];
    }

    addProduce(newProduce) {
        this.database.push(newProduce);
    }

    // Search bar
    search(toSearch) {
        return this.database.filter(
            (produce) =>
                produce.getName() === toSearch || produce.getLocation() === toSearch
        );
    }

    // filter by distance
    filterDistance(dist) {
        return this.database.filter((produce) => produce.getDist() <= dist);
    }

    // filter by type
    filterType(type) {
        return this.database.filter((produce) => produce.getType() === type);
    }
}