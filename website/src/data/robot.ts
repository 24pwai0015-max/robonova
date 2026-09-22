export interface RobotSpecs {
  height: string;
  weight: string;
  movement: string;
  power: string;
  communication: string;
  controller: string;
}

export interface ComponentSection {
  title: string;
  items: string[];
}

export interface RobotConfig {
  specs: RobotSpecs;
  architectureFlow: string[];
  components: Record<string, ComponentSection>;
}

export const robotSpecs: RobotConfig = {
  specs: {
    height: '2-3ft',
    weight: '8-12kg',
    movement: 'legs',
    power: 'Li-ion',
    communication: 'WiFi + Bluetooth',
    controller: 'Raspberry Pi + Arduino'
  },
  architectureFlow: [
    'SENSORS',
    'PERCEPTION',
    'AI BRAIN',
    'DECISION',
    'CONTROL',
    'ACTUATORS'
  ],
  components: {
    sensors: {
      title: 'Sensors',
      items: ['Camera', 'Microphone', 'Ultrasonic', 'Touch']
    },
    controllers: {
      title: 'Controllers',
      items: ['Raspberry Pi', 'Arduino']
    },
    actuators: {
      title: 'Actuators',
      items: ['Servo', 'DC', 'Stepper Motors']
    },
    power: {
      title: 'Power',
      items: ['Li-ion Battery', 'Motor Drivers']
    },
    communication: {
      title: 'Communication',
      items: ['WiFi', 'Bluetooth', 'Mobile App']
    },
    aiBrain: {
      title: 'AI Brain',
      items: ['Speech Recognition', 'Computer Vision', 'Path Planning', 'NLP']
    }
  }
};
