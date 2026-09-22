export type JourneyStatus = 'completed' | 'current' | 'upcoming';

export interface JourneyStage {
  id: string;
  title: string;
  description: string;
  status: JourneyStatus;
  icon: string;
}

export const journeyStages: JourneyStage[] = [
  { id: 'idea', title: 'IDEA', description: 'The conceptualization of RoboNova.', status: 'completed', icon: 'lightbulb' },
  { id: 'robotics-foundation', title: 'ROBOTICS FOUNDATION', description: 'Learning the basics of robotics.', status: 'completed', icon: 'book' },
  { id: 'electronics', title: 'ELECTRONICS', description: 'Understanding circuits and components.', status: 'current', icon: 'zap' },
  { id: 'embedded-systems', title: 'EMBEDDED SYSTEMS', description: 'Microcontrollers and low-level programming.', status: 'upcoming', icon: 'cpu' },
  { id: 'sensors', title: 'SENSORS', description: 'Interfacing with the physical world.', status: 'upcoming', icon: 'eye' },
  { id: 'motion', title: 'MOTION', description: 'Motors, actuators, and kinematics.', status: 'upcoming', icon: 'activity' },
  { id: 'computer-vision', title: 'COMPUTER VISION', description: 'Seeing and understanding environments.', status: 'upcoming', icon: 'camera' },
  { id: 'ai-ml', title: 'AI / ML', description: 'Machine learning and artificial intelligence.', status: 'upcoming', icon: 'brain' },
  { id: 'autonomy', title: 'AUTONOMY', description: 'Navigation and autonomous decision making.', status: 'upcoming', icon: 'navigation' },
  { id: 'robonova-prototype', title: 'ROBONOVA PROTOTYPE', description: 'Building the first physical prototype.', status: 'upcoming', icon: 'tool' },
  { id: 'robonova-ai', title: 'ROBONOVA AI', description: 'Integrating the AI brain into the physical body.', status: 'upcoming', icon: 'bot' },
  { id: 'intelligent-machine', title: 'INTELLIGENT MACHINE', description: 'A fully autonomous, intelligent robot.', status: 'upcoming', icon: 'star' }
];
