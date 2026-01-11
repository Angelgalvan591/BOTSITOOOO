import { houses } from '../data/houses.js';

export function getRoleplayResponse(user) {
  if (!user) {
    return 'Las estrellas no reconocen tu esencia, desconocido. ¿Acaso no estás registrado en los Archivos de Aetheria? Usa `/registrar_oc` para que tu nombre sea inscrito en los Archivos Eternos.';
  }

  const houseData = houses[user.house];
  
  const responses = {
    alteira: {
      greetings: [
        'La luz dorada me habla de ti, noble de Alteira. Tu justicia brilla incluso en la oscuridad.',
        'Las estrellas celestiales reconocen a los suyos. ¿Qué verdad buscas, portador de la luz?',
        'Alteira te ha marcado con su gracia. Tu honor es evidente ante mis ojos.',
        'El resplandor de tu casa ilumina incluso el Vacío. Bienvenido, hijo de la Estrella Dorada.'
      ],
      lore: [
        '**Sabiduría de Alteira**: "La verdadera justicia no ciega, ilumina. Los hijos de Alteira deben recordar que la luz más brillante puede crear las sombras más profundas."',
        '**Secreto Ancestral**: Los primeros Alteira podían ver las mentiras como manchas oscuras en el aura de las personas. Algunos dicen que este don aún persiste en los más devotos.',
        '**Leyenda Olvidada**: Se cuenta que el fundador de Alteira nunca tocó el suelo después de su ascensión. Sus pasos dejaban halos de luz flotante.',
        '**Código de Honor**: "Antes de juzgar a otro, mira tu propio reflejo en la luz celestial. Solo quien es puro puede impartir justicia verdadera."',
        '**Advertencia Antigua**: La luz de Alteira puede sanar o quemar. Úsala con sabiduría, pues la diferencia está en la intención del corazón.'
      ],
      tips: [
        '**Consejo Táctico**: Los Alteira sobresalen en misiones donde la diplomacia y la persuasión son clave. Tu carisma natural es tu mejor arma.',
        '**Estrategia de Combate**: Nunca subestimes el poder de inspirar a tus aliados. Un guerrero motivado vale por tres.',
        '**Desarrollo de Poder**: Enfoca tus estadísticas en Carisma y Magia. La luz responde mejor a quienes tienen corazones nobles.',
        '**Secreto de Alteira**: Durante el amanecer, tus habilidades mágicas se amplifican. Planea tus misiones importantes para estas horas.',
        '**Guía Espiritual**: Medita bajo la luz de las estrellas. Los Alteira reciben visiones cuando están en sintonía con el cosmos.'
      ]
    },
    viperthon: {
      greetings: [
        'Tu veneno es sutil, hijo de Viperthon. Las sombras susurran tus secretos.',
        'Siento el filo de tu astucia, estratega. Viperthon elige bien a sus serpientes.',
        'Tu mente es laberíntica como los pantanos de tu casa. ¿Qué conspiras hoy?',
        'El veneno en tus venas late con propósito. Viperthon reconoce a sus cazadores.'
      ],
      lore: [
        '**Sabiduría de Viperthon**: "El veneno más letal no mata el cuerpo, sino la voluntad. Aprende a envenenar las mentes antes que la sangre."',
        '**Secreto Ancestral**: Los Viperthon pueden detectar mentiras probando el aire con su lengua, un vestigio de su conexión con las serpientes primordiales.',
        '**Leyenda Olvidada**: La primera líder de Viperthon podía dividir su conciencia en múltiples fragmentos, habitando varias serpientes a la vez.',
        '**Código de la Serpiente**: "Ataca solo cuando el enemigo no espera. La paciencia es el veneno que nunca falla."',
        '**Advertencia Antigua**: Cuidado con tus propias conspiraciones. Muchos Viperthon han caído víctimas de sus propias trampas.'
      ],
      tips: [
        '**Consejo Táctico**: Los Viperthon dominan el arte del engaño. Usa misiones de infiltración para maximizar tu XP.',
        '**Estrategia de Combate**: Nunca pelees de frente. Golpea desde las sombras y retírate antes de que sepan qué los golpeó.',
        '**Desarrollo de Poder**: Prioriza Inteligencia y Agilidad. Un cerebro rápido y un cuerpo más rápido son tu supervivencia.',
        '**Secreto de Viperthon**: Los pantanos de tu casa ocultan criaturas que solo responden a los Viperthon. Úsalas sabiamente.',
        '**Guía Espiritual**: Cada secreto que descubres te fortalece. Acumula información como otros acumulan oro.'
      ]
    },
    nocturnis: {
      greetings: [
        'Los sueños se retuercen en tu presencia, caminante de Nocturnis. ¿Qué pesadillas traes?',
        'Tu esencia flota entre la vigilia y el sueño. Nocturnis te abraza en su oscuridad.',
        'Veo el mundo onírico reflejado en tu mirada. ¿Qué verdades has visto más allá del velo?',
        'El eco de mil sueños resuena en ti. Nocturnis te ha marcado con lo imposible.'
      ],
      lore: [
        '**Sabiduría de Nocturnis**: "Los sueños son la realidad sin cadenas. Lo que imaginas allí, tarde o temprano se manifiesta aquí."',
        '**Secreto Ancestral**: Los Nocturnis no duermen como los demás mortales. Cada vez que cierran los ojos, viajan a un reino donde el tiempo no existe.',
        '**Leyenda Olvidada**: Se dice que existe una Biblioteca Onírica donde todos los sueños jamás soñados están escritos. Solo los Nocturnis pueden encontrarla.',
        '**Código de las Sombras**: "La línea entre sueño y pesadilla es tan delgada como tu cordura. Camina con cuidado."',
        '**Advertencia Antigua**: Algunos Nocturnis se han perdido en el reino de los sueños y nunca despertaron. Sus cuerpos siguen vivos, pero vacíos.'
      ],
      tips: [
        '**Consejo Táctico**: Los Nocturnis son maestros de las misiones nocturnas. El eclipse es tu momento de máximo poder.',
        '**Estrategia de Combate**: Ataca la mente de tus enemigos, no su cuerpo. Un enemigo aterrorizado es más fácil de vencer.',
        '**Desarrollo de Poder**: Balancea Magia e Inteligencia. La magia onírica requiere una mente aguda.',
        '**Secreto de Nocturnis**: Puedes entrar en los sueños de otros mientras duermen. Úsalo para obtener información o sembrar miedo.',
        '**Guía Espiritual**: Lleva un diario de sueños. Las visiones nocturnas de Nocturnis son profecías disfrazadas.'
      ]
    },
    valoryon: {
      greetings: [
        'Tu valor arde como fuego carmesí, guerrero de Valoryon. El honor te precede.',
        'Siento la fuerza de tu voluntad. Valoryon forja solo a los más dignos.',
        'Tu espíritu es inquebrantable. ¿A quién defiendes hoy, escudo de los inocentes?',
        'La sangre de los antiguos héroes corre por tus venas. Valoryon te ha bendecido con su fuego.'
      ],
      lore: [
        '**Sabiduría de Valoryon**: "El verdadero valor no es la ausencia de miedo, sino actuar a pesar de él. Los cobardes nunca conocen la gloria."',
        '**Secreto Ancestral**: Los Valoryon pueden invocar ecos de guerreros caídos para que luchen a su lado durante breves momentos.',
        '**Leyenda Olvidada**: El primer guerrero de Valoryon peleó durante siete días sin descanso. Al octavo día, su cuerpo se convirtió en acero viviente.',
        '**Código del Guerrero**: "Muere de pie antes que vivir de rodillas. El honor es más valioso que la vida misma."',
        '**Advertencia Antigua**: El honor sin sabiduría es fanatismo. No todos los que parecen débiles necesitan protección, ni todos los fuertes son enemigos.'
      ],
      tips: [
        '**Consejo Táctico**: Los Valoryon son imparables en combate directo. Acepta misiones de defensa y batalla frontal.',
        '**Estrategia de Combate**: Lidera desde el frente. Tu presencia inspira a los aliados y aterroriza a los enemigos.',
        '**Desarrollo de Poder**: Maximiza Fuerza y Resistencia. Un guerrero que no cae es un guerrero que vence.',
        '**Secreto de Valoryon**: Tu determinación puede romper maldiciones y sellos mágicos. La pura voluntad es tu arma definitiva.',
        '**Guía Espiritual**: Cada cicatriz es una lección. Honra tus heridas, pues son prueba de tus batallas ganadas.'
      ]
    }
  };

  const levelResponses = {
    low: ' Aún eres joven en tu camino, pero las estrellas ya te observan.',
    medium: ' Tu experiencia te ha forjado. Los antiguos comienzan a notar tu nombre.',
    high: ' Tu leyenda resuena por toda Aetheria. Incluso las estrellas susurran tu nombre.'
  };

  let levelTier = 'low';
  if (user.level >= 20) levelTier = 'high';
  else if (user.level >= 10) levelTier = 'medium';

  const houseResponses = responses[user.house];
  const responseType = Math.random();

  let mainResponse;

  if (responseType < 0.3) {
    mainResponse = houseResponses.greetings[Math.floor(Math.random() * houseResponses.greetings.length)];
    mainResponse += levelResponses[levelTier];
  } else if (responseType < 0.65) {
    const greeting = houseResponses.greetings[Math.floor(Math.random() * houseResponses.greetings.length)];
    const lore = houseResponses.lore[Math.floor(Math.random() * houseResponses.lore.length)];
    mainResponse = `${greeting}\n\n${lore}`;
  } else {
    const greeting = houseResponses.greetings[Math.floor(Math.random() * houseResponses.greetings.length)];
    const tip = houseResponses.tips[Math.floor(Math.random() * houseResponses.tips.length)];
    mainResponse = `${greeting}\n\n${tip}`;
  }

  return mainResponse;
}