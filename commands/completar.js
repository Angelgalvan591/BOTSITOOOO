import { SlashCommandBuilder, EmbedBuilder } from 'discord.js';
import User from '../models/User.js';
import { houses } from '../data/houses.js';export default {
data: new SlashCommandBuilder()
.setName('completar')
.setDescription('Completa tu misión actual'),async execute(interaction) {
const user = await User.findOne({ discordId: interaction.user.id }).populate('currentMission');if (!user) {
  return interaction.reply({ 
    content: 'No tienes un personaje registrado.', 
    ephemeral: true 
  });
}if (!user.currentMission || user.currentMission.completed) {
  return interaction.reply({ 
    content: 'No tienes ninguna misión activa.', 
    ephemeral: true 
  });
}const mission = user.currentMission;
mission.completed = true;
await mission.save();user.completedMissions.push(mission.uniqueId);
const leveledUp = user.addXP(mission.xpReward);user.currentMission = null;
await user.save();const houseData = houses[user.house];const embed = new EmbedBuilder()
  .setColor(houseData.color)
  .setTitle('✅ Misión Completada')
  .setDescription(`Has ganado **${mission.xpReward} XP**`)
  .addFields(
    { name: 'Nivel', value: user.level.toString(), inline: true },
    { name: 'XP', value: `${user.xp}/${user.level * 100}`, inline: true }
  )
  .setTimestamp();if (leveledUp) {
  embed.setTitle('🎉 ¡Subiste de Nivel!');
  embed.setDescription(`Ahora eres nivel **${user.level}**\n+${mission.xpReward} XP`);
}await interaction.reply({ embeds: [embed] });
}
};