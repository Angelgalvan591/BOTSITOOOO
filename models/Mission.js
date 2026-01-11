import mongoose from 'mongoose';

const missionSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  missionText: { type: String, required: true },
  house: { type: String, required: true },
  xpReward: { type: Number, required: true },
  completed: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
  uniqueId: { type: String, required: true, unique: true }
});

export default mongoose.model('Mission', missionSchema);