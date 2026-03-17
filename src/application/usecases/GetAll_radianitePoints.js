export default class GetAllRadianitePoint {
    constructor(radianitePointRepository) {
        this.radianitePointRepository = radianitePointRepository;
    }

    async execute() {
        return await this.radianitePointRepository.findAll();
    }
}
