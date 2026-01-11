import { SlashCommandBuilder, EmbedBuilder } from 'discord.js';
import User from '../models/User.js';
import { houses } from '../data/houses.js';

export default {
  data: new SlashCommandBuilder()
    .setName('registrar_oc')
    .setDescription('Registra tu personaje en Aetheria')
    .addStringOption(option =>
      option.setName('nombre')
        .setDescription('Nombre de tu OC')
        .setRequired(true)
    )
    .addStringOption(option =>
      option.setName('casa')
        .setDescription('Elige tu casa')
        .setRequired(true)
        .addChoices(
          { name: houses.alteira.name, value: 'alteira' },
          { name: houses.viperthon.name, value: 'viperthon' },
          { name: houses.nocturnis.name, value: 'nocturnis' },
          { name: houses.valoryon.name, value: 'valoryon' }
        )
    ),

  async execute(interaction) {
    const existingUser = await User.findOne({ discordId: interaction.user.id });
    
    if (existingUser) {
      return interaction.reply({ 
        content: 'Ya tienes un personaje registrado.', 
        ephemeral: true 
      });
    }

    const ocName = interaction.options.getString('nombre');
    const house = interaction.options.getString('casa');
    const houseData = houses[house];

    const newUser = new User({
      discordId: interaction.user.id,
      ocName: ocName,
      house: house,
      stats: {
        fuerza: houseData.statBonus.fuerza || 0,
        agilidad: houseData.statBonus.agilidad || 0,
        inteligencia: houseData.statBonus.inteligencia || 0,
        resistencia: houseData.statBonus.resistencia || 0,
        carisma: houseData.statBonus.carisma || 0,
        magia: houseData.statBonus.magia || 0
      }
    });

    await newUser.save();

    const embed = new EmbedBuilder()
      .setColor(houseData.color)
      .setTitle(`${houseData.emoji} Bienvenido a ${houseData.name}`)
      .setDescription(`**${ocName}** ha sido registrado.`)
      .addFields(
        { name: 'Casa', value: houseData.name, inline: true },
        { name: 'Nivel', value: '1', inline: true },
        { name: 'Bonificación', value: houseData.bonus },
        { name: 'Stats Iniciales', value: `Los bonos de ${houseData.name.split('﹒')[2]} han sido aplicados. Usa \`/stats\` para ver tus estadísticas.` }
      )
      .setFooter({ text: 'Usa /editar_stats para configurar tus habilidades' })
      .setTimestamp();

    await interaction.reply({ embeds: [embed] });
  }
};