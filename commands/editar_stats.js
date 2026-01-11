import { SlashCommandBuilder, EmbedBuilder } from 'discord.js';
import User from '../models/User.js';
import { houses } from '../data/houses.js';

export default {
  data: new SlashCommandBuilder()
    .setName('editar_stats')
    .setDescription('Edita las estadísticas y habilidades de tu OC')
    .addSubcommand(subcommand =>
      subcommand
        .setName('estadisticas')
        .setDescription('Modifica tus estadísticas base')
        .addIntegerOption(option =>
          option.setName('fuerza')
            .setDescription('Fuerza (0-100)')
            .setMinValue(0)
            .setMaxValue(100)
        )
        .addIntegerOption(option =>
          option.setName('agilidad')
            .setDescription('Agilidad (0-100)')
            .setMinValue(0)
            .setMaxValue(100)
        )
        .addIntegerOption(option =>
          option.setName('inteligencia')
            .setDescription('Inteligencia (0-100)')
            .setMinValue(0)
            .setMaxValue(100)
        )
        .addIntegerOption(option =>
          option.setName('resistencia')
            .setDescription('Resistencia (0-100)')
            .setMinValue(0)
            .setMaxValue(100)
        )
        .addIntegerOption(option =>
          option.setName('carisma')
            .setDescription('Carisma (0-100)')
            .setMinValue(0)
            .setMaxValue(100)
        )
        .addIntegerOption(option =>
          option.setName('magia')
            .setDescription('Magia (0-100)')
            .setMinValue(0)
            .setMaxValue(100)
        )
    )
    .addSubcommand(subcommand =>
      subcommand
        .setName('agregar_habilidad')
        .setDescription('Agrega una nueva habilidad')
        .addStringOption(option =>
          option.setName('nombre')
            .setDescription('Nombre de la habilidad')
            .setRequired(true)
        )
        .addStringOption(option =>
          option.setName('tipo')
            .setDescription('Tipo de habilidad')
            .setRequired(true)
            .addChoices(
              { name: 'Ofensiva', value: 'Ofensiva' },
              { name: 'Defensiva', value: 'Defensiva' },
              { name: 'Soporte', value: 'Soporte' },
              { name: 'Pasiva', value: 'Pasiva' },
              { name: 'Utilitaria', value: 'Utilitaria' }
            )
        )
        .addStringOption(option =>
          option.setName('descripcion')
            .setDescription('Descripción de la habilidad')
            .setRequired(true)
        )
    )
    .addSubcommand(subcommand =>
      subcommand
        .setName('eliminar_habilidad')
        .setDescription('Elimina una habilidad existente')
        .addStringOption(option =>
          option.setName('nombre')
            .setDescription('Nombre de la habilidad a eliminar')
            .setRequired(true)
        )
    ),

  async execute(interaction) {
    const user = await User.findOne({ discordId: interaction.user.id });

    if (!user) {
      return interaction.reply({ 
        content: 'No tienes un personaje registrado. Usa `/registrar_oc`', 
        ephemeral: true 
      });
    }

    const subcommand = interaction.options.getSubcommand();
    const houseData = houses[user.house];

    if (subcommand === 'estadisticas') {
      const fuerza = interaction.options.getInteger('fuerza');
      const agilidad = interaction.options.getInteger('agilidad');
      const inteligencia = interaction.options.getInteger('inteligencia');
      const resistencia = interaction.options.getInteger('resistencia');
      const carisma = interaction.options.getInteger('carisma');
      const magia = interaction.options.getInteger('magia');

      if (fuerza !== null) user.stats.fuerza = fuerza;
      if (agilidad !== null) user.stats.agilidad = agilidad;
      if (inteligencia !== null) user.stats.inteligencia = inteligencia;
      if (resistencia !== null) user.stats.resistencia = resistencia;
      if (carisma !== null) user.stats.carisma = carisma;
      if (magia !== null) user.stats.magia = magia;

      await user.save();

      const embed = new EmbedBuilder()
        .setColor(houseData.color)
        .setTitle('✅ Estadísticas Actualizadas')
        .setDescription(`Las estadísticas de **${user.ocName}** han sido modificadas.`)
        .addFields(
          { name: '💪 Fuerza', value: user.stats.fuerza.toString(), inline: true },
          { name: '⚡ Agilidad', value: user.stats.agilidad.toString(), inline: true },
          { name: '🧠 Inteligencia', value: user.stats.inteligencia.toString(), inline: true },
          { name: '🛡️ Resistencia8:02 p.m.', value: user.stats.resistencia.toString(), inline: true },
{ name: '✨ Carisma', value: user.stats.carisma.toString(), inline: true },
{ name: '🔮 Magia', value: user.stats.magia.toString(), inline: true }
)
.setTimestamp();  return interaction.reply({ embeds: [embed] });
}if (subcommand === 'agregar_habilidad') {
  const nombre = interaction.options.getString('nombre');
  const tipo = interaction.options.getString('tipo');
  const descripcion = interaction.options.getString('descripcion');  if (user.habilidades.length >= 10) {
    return interaction.reply({ 
      content: 'Has alcanzado el límite máximo de 10 habilidades.', 
      ephemeral: true 
    });
  }  const habilidadExiste = user.habilidades.some(h => h.nombre.toLowerCase() === nombre.toLowerCase());  if (habilidadExiste) {
    return interaction.reply({ 
      content: 'Ya tienes una habilidad con ese nombre.', 
      ephemeral: true 
    });
  }  user.habilidades.push({
    nombre: nombre,
    tipo: tipo,
    descripcion: descripcion
  });  await user.save();  const embed = new EmbedBuilder()
    .setColor(houseData.color)
    .setTitle('⚔️ Nueva Habilidad Agregada')
    .setDescription(`**${nombre}** ha sido añadida a tu arsenal.`)
    .addFields(
      { name: 'Tipo', value: tipo, inline: true },
      { name: 'Descripción', value: descripcion }
    )
    .setFooter({ text: `Habilidades totales: ${user.habilidades.length}/10` })
    .setTimestamp();  return interaction.reply({ embeds: [embed] });
}if (subcommand === 'eliminar_habilidad') {
  const nombre = interaction.options.getString('nombre');  const index = user.habilidades.findIndex(h => h.nombre.toLowerCase() === nombre.toLowerCase());  if (index === -1) {
    return interaction.reply({ 
      content: 'No se encontró una habilidad con ese nombre.', 
      ephemeral: true 
    });
  }  const habilidadEliminada = user.habilidades[index];
  user.habilidades.splice(index, 1);  await user.save();  const embed = new EmbedBuilder()
    .setColor(houseData.color)
    .setTitle('🗑️ Habilidad Eliminada')
    .setDescription(`**${habilidadEliminada.nombre}** ha sido removida.`)
    .setFooter({ text: `Habilidades restantes: ${user.habilidades.length}/10` })
    .setTimestamp();  return interaction.reply({ embeds: [embed] });
}
}
};