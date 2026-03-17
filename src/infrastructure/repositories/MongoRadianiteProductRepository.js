import RadianitePointRepository from "../../domain/repositories/radianitePointsRepository.js";
import RadianitePointsModel      from "../database/models/radianitePointsModel.js";

export default class MongoRadianitePointRepository extends RadianitePointRepository {
  async save(radianitePoint) {
    await RadianitePointsModel.findOneAndUpdate(
      { code: radianitePoint.code },
      radianitePoint,
      { upsert: true, new: true }
    );
    return radianitePoint;
  }

  async findAll() {
    return await RadianitePointsModel.find();
  }

  async findBySku(code) {
    return await RadianitePointsModel.findOne({ code }) ?? null;
  }

  async delete(code) {
    const result = await RadianitePointsModel.findOneAndDelete({ code });
    if (!result) throw new Error(`RadianitePoint with code "${code}" not found`);
  }
}