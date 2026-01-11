import { SlashCommandBuilder, EmbedBuilder } from 'discord.js';
import { houses } from '../data/houses.js';

export default {
  data: new SlashCommandBuilder()
    .setName('casa')
    .setDescription('Información sobre las casas')
    .addStringOption(option =>
      option.setName('nombre')
        .setDescription('Nombre de la casa')
        .setRequired(false)
        .addChoices(
          { name: 'Alteira', value: 'alteira' },
          { name: 'Viperthon', value: 'viperthon' },
          { name: 'Nocturnis', value: 'nocturnis' },
          { name: 'Valoryon', value: 'valoryon' }
        )
    ),

  async execute(interaction) {
    const houseName = interaction.options.getString('nombre');

    if (houseName) {
      const houseData = houses[houseName];
      
      const embed = new EmbedBuilder()
        .setColor(houseData.color)
        .setTitle(`${houseData.emoji} ${houseData.name}`)
        .setDescription(houseData.description)
        .addFields(
          { name: 'Bonificación', value: houseData.bonus }
        )
        .setTimestamp();

      return interaction.reply({ embeds: [embed] });
    }

    const embed = new EmbedBuilder()
      .setColor(0xFFFFFF)
      .setTitle('🏛️ Las Cuatro Casas de Aetheria')
      .setDescription('Cada casa otorga habilidades únicas a sus miembros.')
      .addFields(
        { name: `${houses.alteira.emoji} ${houses.alteira.name}`, value: houses.alteira.description },
        { name: `${houses.viperthon.emoji} ${houses.viperthon.name}`, value: houses.viperthon.description },
        { name: `${houses.nocturnis.emoji} ${houses.nocturnis.name}`, value: houses.nocturnis.description },
        { name: `${houses.valoryon.emoji} ${houses.valoryon.name}`, value: houses.valoryon.description }
      )
      .setFooter({ text: 'Usa /casa [nombre] para más detalles' });

    await interaction.reply({ embeds: [embed] });
  }
};