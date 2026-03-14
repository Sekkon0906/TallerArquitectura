export default class GetAllRiotPoint {
    constructor(riotPointRepository) {
        this.riotPointRepository = riotPointRepository;
    }

    async execute() {
        return await this.riotPointRepository.findAll();
    }
}
