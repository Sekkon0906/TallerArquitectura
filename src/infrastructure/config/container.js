import MongoProductRepository from "../repositories/MongoProductRepository.js";
import CreateRiotPoint from "../../application/usecases/Create_riotPoints.js";
import GetAllRiotPoints from "../../application/usecases/GetAll_riotPoints.js";
import RiotPointController from "../controllers/riotPointsController.js";

const repository = new MongoProductRepository();

const createRiotPoint = new CreateRiotPoint(repository);
const getAllRiotPoints = new GetAllRiotPoints(repository);

const riotPointController = new RiotPointController(
    createRiotPoint,
    getAllRiotPoints
);

export { riotPointController };