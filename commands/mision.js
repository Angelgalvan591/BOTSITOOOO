import { SlashCommandBuilder, EmbedBuilder } from 'discord.js';
import User from '../models/User.js';
import Mission from '../models/Mission.js';
import { generateMission } from '../utils/missionGenerator.js';
import { houses } from '../data/houses.js';export default {
data: new SlashCommandBuilder()
.setName('mision')
.setDescription('Recibe una nueva misión'),async execute(interaction) {
const user = await User.findOne({ discordId: interaction.user.id }).populate('currentMission');if (!user) {
  return interaction.reply({ 
    content: 'No tienes un personaje registrado.', 
    ephemeral: true 
  });
}if (user.currentMission && !user.currentMission.completed) {
  return interaction.reply({ 
    content: 'Ya tienes una misión activa. Complétala con `/completar` primero.', 
    ephemeral: true 
  });
}const now = new Date();
const cooldown = 60 * 60 * 1000;if (user.lastMission && (now - user.lastMission) < cooldown) {
  const timeLeft = Math.ceil((cooldown - (now - user.lastMission)) / (60 * 1000));
  return interaction.reply({ 
    content: `Espera ${timeLeft} minutos para tu siguiente misión.`, 
    ephemeral: true 
  });
}const missionData = generateMission(user.house, user.completedMissions);const mission = new Mission({
  userId: user.discordId,
  missionText: missionData.text,
  house: user.house,
  xpReward: missionData.xp,
  uniqueId: missionData.uniqueId
});await mission.save();user.currentMission = mission._id;
user.lastMission = now;
await user.save();const houseData = houses[user.house];const embed = new EmbedBuilder()
  .setColor(houseData.color)
  .setTitle(`${houseData.emoji} Nueva Misión para ${houseData.name}`)
  .setDescription(missionData.text)
  .addFields(
    { name: 'Recompensa', value: `${missionData.xp} XP`, inline: true }
  )
  .setFooter({ text: 'Usa /completar cuando termines' })
  .setTimestamp();await interaction.reply({ embeds: [embed] });
}
};