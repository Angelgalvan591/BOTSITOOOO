import { SlashCommandBuilder, EmbedBuilder } from 'discord.js';
import User from '../models/User.js';
import { houses } from '../data/houses.js';

export default {
  data: new SlashCommandBuilder()
    .setName('stats')
    .setDescription('Muestra las estadísticas de tu OC'),

  async execute(interaction) {
    const user = await User.findOne({ discordId: interaction.user.id });

    if (!user) {
      return interaction.reply({ 
        content: 'No tienes un personaje registrado. Usa `/registrar_oc`', 
        ephemeral: true 
      });
    }

    const houseData = houses[user.house];
    const totalStats = user.getTotalStats();

    const statsBar = (value) => {
      const filled = Math.floor(value / 10);
      const empty = 10 - filled;
      return '█'.repeat(filled) + '░'.repeat(empty) + ` ${value}/100`;
    };

    const embed = new EmbedBuilder()
      .setColor(houseData.color)
      .setTitle(`📊 Stats de ${user.ocName}`)
      .setDescription(`**${houseData.name}** • Nivel ${user.level}`)
      .addFields(
        { name: '💪 Fuerza', value: statsBar(user.stats.fuerza) },
        { name: '⚡ Agilidad', value: statsBar(user.stats.agilidad) },
        { name: '🧠 Inteligencia', value: statsBar(user.stats.inteligencia) },
        { name: '🛡️ Resistencia', value: statsBar(user.stats.resistencia) },
        { name: '✨ Carisma', value: statsBar(user.stats.carisma) },
        { name: '🔮 Magia', value: statsBar(user.stats.magia) },
        { name: '📈 Total', value: `${totalStats}/600`, inline: true }
      )
      .setFooter({ text: 'Usa /editar_stats para modificar tus estadísticas' })
      .setTimestamp();

    if (user.habilidades.length > 0) {
      const habilidadesList = user.habilidades.map(h => 
        `**${h.nombre}** (${h.tipo})\n*${h.descripcion}*`
      ).join('\n\n');
      embed.addFields({ name: '⚔️ Habilidades', value: habilidadesList });
    }

    await interaction.reply({ embeds: [embed] });
  }
};