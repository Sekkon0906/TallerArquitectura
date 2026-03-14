import RiotPoint from "../../domain/entities/riotPoints.js";

export default class CreateRiotPoint {
    constructor(riotPointRepository) {
        this.riotPointRepository = riotPointRepository;
    }

    async execute({code, amount}) {
        const riotPoint = new RiotPoint(code, amount);
        return await this.riotPointRepository.save(riotPoint);
    }
}