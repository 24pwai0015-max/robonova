export type LearningStatus = 'completed' | 'current' | 'upcoming';

export interface LearningDay {
  id: string;
  title: string;
  description: string;
  status: LearningStatus;
  topics: string[];
  roboNovaApplication?: string;
}

export interface LearningWeek {
  id: string;
  title: string;
  status: LearningStatus;
  days: LearningDay[];
}

export interface LearningPhase {
  id: string;
  title: string;
  weeks: LearningWeek[];
}

export const learningPlan: LearningPhase[] = [
  {
    id: 'phase-0',
    title: 'Phase 0: Robotics Foundation',
    weeks: [
      {
        id: 'week-1',
        title: 'Week 1: Robotics Fundamentals',
        status: 'completed',
        days: [
          { id: 'w1-d1', title: 'Introduction to Robotics', description: 'Basics of robotics and history.', status: 'completed', topics: ['History', 'Definitions'] },
          { id: 'w1-d2', title: 'Robot Anatomy & Architecture', description: 'Understanding physical structures.', status: 'completed', topics: ['Anatomy', 'Architecture'] },
          { id: 'w1-d3', title: 'Types of Robots', description: 'Different robot classifications.', status: 'completed', topics: ['Industrial', 'Service', 'Mobile'] },
          { id: 'w1-d4', title: 'Degrees of Freedom, Joints & Links', description: 'Kinematics fundamentals.', status: 'completed', topics: ['DOF', 'Joints', 'Links'] },
          { id: 'w1-d5', title: 'Actuators & Locomotion', description: 'How robots move.', status: 'completed', topics: ['Motors', 'Locomotion'] },
          { id: 'w1-d6', title: 'Sensors & Perception', description: 'How robots sense the world.', status: 'completed', topics: ['Sensors', 'Perception'] },
          { id: 'w1-d7', title: 'Week Review & Mini Project', description: 'Reviewing concepts learned.', status: 'completed', topics: ['Review', 'Project'] }
        ]
      },
      {
        id: 'week-2',
        title: 'Week 2: Electronics & Electricity',
        status: 'current',
        days: [
          { id: 'w2-d1', title: 'Introduction to Electronics', description: 'Basics of electronic systems.', status: 'completed', topics: ['Basics', 'Safety'] },
          { id: 'w2-d2', title: 'Voltage, Current & Resistance', description: 'Core electrical concepts.', status: 'completed', topics: ['Voltage', 'Current', 'Resistance'] },
          { id: 'w2-d3', title: 'Ohm\'s Law & Circuit Analysis', description: 'Mathematical relationships in circuits.', status: 'completed', topics: ['Ohm\'s Law', 'Analysis'] },
          { id: 'w2-d4', title: 'Electronic Components', description: 'Resistors, capacitors, and more.', status: 'current', topics: ['Components', 'Datasheets'], roboNovaApplication: 'Selecting components for the power distribution board' }
        ]
      }
    ]
  }
];
