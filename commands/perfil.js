import { SlashCommandBuilder, EmbedBuilder } from 'discord.js';
import User from '../models/User.js';
import { houses } from '../data/houses.js';

export default {
  data: new SlashCommandBuilder()
    .setName('perfil')
    .setDescription('Muestra tu perfil de OC'),

  async execute(interaction) {
    const user = await User.findOne({ discordId: interaction.user.id });

    if (!user) {
      return interaction.reply({ 
        content: 'No tienes un personaje registrado. Usa `/registrar_oc`', 
        ephemeral: true 
      });
    }

    const houseData = houses[user.house];
    const xpNeeded = user.level * 100;
    const xpProgress = `${user.xp}/${xpNeeded}`;

    const embed = new EmbedBuilder()
      .setColor(houseData.color)
      .setTitle(`${houseData.emoji} ${user.ocName}`)
      .setDescription(`Miembro de ${houseData.name}`)
      .addFields(
        { name: 'Nivel', value: user.level.toString(), inline: true },
        { name: 'XP', value: xpProgress, inline: true },
        { name: 'Afinidad', value: user.affinity, inline: true }
      )
      .setFooter({ text: `Misiones completadas: ${user.completedMissions.length}` })
      .setTimestamp();

    if (user.pets.length > 0) {
      const petsList = user.pets.slice(0, 5).map(p => `${p.name} (${p.rarity})`).join('\n');
      embed.addFields({ name: 'Mascotas', value: petsList, inline: true });
    }

    if (user.items.length > 0) {
      const itemsList = user.items.slice(0, 5).map(i => `${i.name} (${i.rarity})`).join('\n');
      embed.addFields({ name: 'Ítems', value: itemsList, inline: true });
    }

    if (user.habilidades.length > 0) {
      const habList = user.habilidades.slice(0, 3).map(h => `**${h.nombre}** (${h.tipo})`).join('\n');
      embed.addFields({ name: 'Habilidades', value: habList });
    }

    await interaction.reply({ embeds: [embed] });
  }
};