import RiotPointsRepository from "../../domain/repositories/riotPointsRepository.js";
import RiotPointsModel      from "../database/models/riotPointsModel.js";

export default class MongoRiotPointRepository extends RiotPointsRepository {
  async save(riotPoint) {
    await RiotPointsModel.findOneAndUpdate(
      { id: riotPoint.id },
      riotPoint,
      { upsert: true, new: true }
    );
    return riotPoint;
  }

  async findAll() {
    return await RiotPointsModel.find();
  }

  async findBySku(code) {
    return await RiotPointsModel.findOne({ code }) ?? null;
  }

  async delete(id) {
    const result = await RiotPointsModel.findOneAndDelete({ id });
    if (!result) throw new Error(`RiotPoint with id "${id}" not found`);
  }
}