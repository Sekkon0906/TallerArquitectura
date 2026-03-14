export default class RiotPointController {

    constructor(createRiotPoint, getAllRiotPoints) {
        this.createRiotPoint = createRiotPoint;
        this.getAllRiotPoints = getAllRiotPoints;
    }

    async create(req, res) {
        try {
            const riotPoint = await this.createRiotPoint.execute(req.body);
            res.status(201).json(riotPoint);
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }

    async getAll(req, res) {
        try {
            const riotPoints = await this.getAllRiotPoints.execute();
            res.status(200).json(riotPoints);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
}