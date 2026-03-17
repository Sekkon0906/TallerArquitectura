import MongoRadianiteProductRepository from "../repositories/MongoRadianiteProductRepository.js";
import MongoRiotPointsProductRepository from "../repositories/MongoRiotProductRepository.js";
import CreateRiotPoint from "../../application/usecases/Create_riotPoints.js";
import GetAllRiotPoints from "../../application/usecases/GetAll_riotPoints.js";
import RiotPointController from "../controllers/riotPointsController.js";
import CreateRadianitePoint from "../../application/usecases/Create_radianitePoints.js";
import GetAllRadianitePoints from "../../application/usecases/GetAll_radianitePoints.js";
import RadianitePointController from "../controllers/radianitePointsController.js";

const repositoryRiot = new MongoRiotPointsProductRepository();
const repositoryRadianite = new MongoRadianiteProductRepository();

const createRiotPoint = new CreateRiotPoint(repositoryRiot);
const getAllRiotPoints = new GetAllRiotPoints(repositoryRiot);
const createRadianitePoint = new CreateRadianitePoint(repositoryRadianite);
const getAllRadianitePoints = new GetAllRadianitePoints(repositoryRadianite);

const riotPointController = new RiotPointController(
    createRiotPoint,
    getAllRiotPoints
);


const radianitePointController = new RadianitePointController(
    createRadianitePoint,
    getAllRadianitePoints
);

export { riotPointController, radianitePointController };