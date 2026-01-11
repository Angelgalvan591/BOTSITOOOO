import { missionData } from '../data/missions.js';

export function generateMission(house, completedMissions) {
  let uniqueId;
  let attempts = 0;
  
  do {
    const verb = missionData.verbs[Math.floor(Math.random() * missionData.verbs.length)];
    const objective = missionData.objectives[Math.floor(Math.random() * missionData.objectives.length)];
    const location = missionData.locations[Math.floor(Math.random() * missionData.locations.length)];
    const condition = missionData.conditions[Math.floor(Math.random() * missionData.conditions.length)];

    uniqueId = `${verb}-${objective}-${location}-${condition}`;
    attempts++;
    
    if (attempts > 100) break;
  } while (completedMissions.includes(uniqueId));

  const parts = uniqueId.split('-');
  const twist = missionData.twists[Math.floor(Math.random() * missionData.twists.length)];

  const text = `**${parts[0]}** ${parts[1]} en **${parts[2]}** ${parts[3]}, ${twist}`;
  
  const xp = Math.floor(Math.random() * (150 - 50 + 1)) + 50;

  return {
    text,
    xp,
    uniqueId
  };
}