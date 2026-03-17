import RiotPointsRepository from "../../domain/repositories/riotPointsRepository.js";
import RiotPointsModel      from "../database/models/riotPointsModel.js";

export default class MongoRiotPointRepository extends RiotPointsRepository {
  async save(riotPoint) {
    await RiotPointsModel.findOneAndUpdate(
      { code: riotPoint.code },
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

  async delete(code) {
    const result = await RiotPointsModel.findOneAndDelete({ code });
    if (!result) throw new Error(`RiotPoint with code "${code}" not found`);
  }
}