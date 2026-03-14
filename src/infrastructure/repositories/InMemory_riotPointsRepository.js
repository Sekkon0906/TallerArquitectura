import RiotPointRepository from "../../domain/repositories/riotPointsRepository.js";

export default class InMemoryRiotPointsRepository extends RiotPointRepository {

    constructor() {
        super();
        this.riotPoints = [];
    }

    async save(riotPoint) {

        const index = this.riotPoints.findIndex(p => p.code === riotPoint.code);

        if (index !== -1) {
            this.riotPoints[index] = riotPoint;
        } else {
            this.riotPoints.push(riotPoint);
        }

        return riotPoint;
    }

    async findAll() {
        return this.riotPoints;
    }
}