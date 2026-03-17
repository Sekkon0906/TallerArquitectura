import RadianitePointRepository from "../../domain/repositories/radianitePointsRepository.js";

export default class InMemoryRadianitePointsRepository extends RadianitePointRepository {

    constructor() {
        super();
        this.radianitePoints = [];
    }

    async save(radianitePoint) {

        const index = this.radianitePoints.findIndex(p => p.code === radianitePoint.code);

        if (index !== -1) {
            this.radianitePoints[index] = radianitePoint;
        } else {
            this.radianitePoints.push(radianitePoint);
        }

        return radianitePoint;
    }

    async findAll() {
        return this.radianitePoints;
    }
}