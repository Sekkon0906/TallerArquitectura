export default class RadianitePointController {

    constructor(createRadianitePoint, getAllRadianitePoints) {
        this.createRadianitePoint = createRadianitePoint;
        this.getAllRadianitePoints = getAllRadianitePoints;
    }

    async create(req, res) {
        try {
            const radianitePoint = await this.createRadianitePoint.execute(req.body);
            res.status(201).json(radianitePoint);
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }

    async getAll(req, res) {
        try {
            const radianitePoints = await this.getAllRadianitePoints.execute();
            res.status(200).json(radianitePoints);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
}