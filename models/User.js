import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  discordId: { type: String, required: true, unique: true },
  ocName: { type: String, required: true },
  level: { type: Number, default: 1 },
  xp: { type: Number, default: 0 },
  house: { type: String, required: true },
  affinity: { type: String, default: 'ninguna' },
  stats: {
    fuerza: { type: Number, default: 0, min: 0, max: 100 },
    agilidad: { type: Number, default: 0, min: 0, max: 100 },
    inteligencia: { type: Number, default: 0, min: 0, max: 100 },
    resistencia: { type: Number, default: 0, min: 0, max: 100 },
    carisma: { type: Number, default: 0, min: 0, max: 100 },
    magia: { type: Number, default: 0, min: 0, max: 100 }
  },
  habilidades: [{ 
    nombre: String,
    descripcion: String,
    tipo: String
  }],
  pets: [{ 
    name: String, 
    rarity: String, 
    obtainedAt: Date 
  }],
  items: [{ 
    name: String, 
    rarity: String, 
    obtainedAt: Date 
  }],
  lastSpin: { type: Date, default: null },
  lastMission: { type: Date, default: null },
  currentMission: { type: mongoose.Schema.Types.ObjectId, ref: 'Mission', default: null },
  completedMissions: [{ type: String }],
  createdAt: { type: Date, default: Date.now }
});

userSchema.methods.addXP = function(amount) {
  this.xp += amount;
  const xpNeeded = this.level * 100;
  if (this.xp >= xpNeeded) {
    this.level++;
    this.xp -= xpNeeded;
    return true;
  }
  return false;
};

userSchema.methods.getTotalStats = function() {
  return this.stats.fuerza + this.stats.agilidad + this.stats.inteligencia + 
         this.stats.resistencia + this.stats.carisma + this.stats.magia;
};

export default mongoose.model('User', userSchema);