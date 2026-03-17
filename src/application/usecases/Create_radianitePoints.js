import RadianitePoint from "../../domain/entities/radianitePoints.js";

export default class CreateRadianitePoint {
    constructor(radianitePointRepository) {
        this.radianitePointRepository = radianitePointRepository;
    }

    async execute({code, amount}) {
        const radianitePoint = new RadianitePoint(code, amount);
        return await this.radianitePointRepository.save(radianitePoint);
    }
}