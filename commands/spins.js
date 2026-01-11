import { SlashCommandBuilder, EmbedBuilder } from 'discord.js';
import User from '../models/User.js';
import { executeSpin } from '../utils/spinSystem.js';

export default {
  data: new SlashCommandBuilder()
    .setName('spin')
    .setDescription('Gira la ruleta diaria'),

  async execute(interaction) {
    const user = await User.findOne({ discordId: interaction.user.id });

    if (!user) {
      return interaction.reply({ 
        content: 'No tienes un personaje registrado.', 
        ephemeral: true 
      });
    }

    const now = new Date();
    const cooldown = 24 * 60 * 60 * 1000;
    
    if (user.lastSpin && (now - user.lastSpin) < cooldown) {
      const timeLeft = Math.ceil((cooldown - (now - user.lastSpin)) / (60 * 60 * 1000));
      return interaction.reply({ 
        content: `Ya usaste tu spin diario. Vuelve en ${timeLeft} horas.`, 
        ephemeral: true 
      });
    }

    const reward = executeSpin();

    if (reward.type === 'pet') {
      user.pets.push({
        name: reward.item.name,
        rarity: reward.item.rarity,
        obtainedAt: now
      });
    } else {
      user.items.push({
        name: reward.item.name,
        rarity: reward.item.rarity,
        obtainedAt: now
      });
    }

    user.lastSpin = now;
    await user.save();

    const rarityColors = {
      común: 0x95A5A6,
      raro: 0x3498DB,
      épico: 0x9B59B6,
      legendario: 0xF39C12
    };

    const embed = new EmbedBuilder()
      .setColor(rarityColors[reward.item.rarity])
      .setTitle('🎰 Spin Diario')
      .setDescription(`**${reward.item.name}**\n*${reward.item.rarity.toUpperCase()}*`)
      .addFields(
        { name: 'Tipo', value: reward.type === 'pet' ? 'Mascota' : 'Ítem' }
      )
      .setFooter({ text: 'Vuelve mañana para otro spin' })
      .setTimestamp();

    await interaction.reply({ embeds: [embed] });
  }
};