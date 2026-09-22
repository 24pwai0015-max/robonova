export type ProjectStatus = 'completed' | 'in-progress' | 'planned';

export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  status: ProjectStatus;
  githubUrl?: string;
  demoUrl?: string;
  image?: string;
  category: string;
}

export const projects: Project[] = [
  {
    id: 'robonova',
    title: 'RoboNova',
    description: 'An intelligent, autonomous robotics platform integrating AI and hardware.',
    technologies: ['Raspberry Pi', 'Arduino', 'Python', 'C++', 'Next.js'],
    status: 'in-progress',
    githubUrl: 'https://github.com/24pwai0015-max/roboNova',
    category: 'Robotics'
  },
  {
    id: 'ai-ml-experiments',
    title: 'AI/ML Experiments',
    description: 'Sandbox for testing machine learning models for perception and control.',
    technologies: ['TensorFlow', 'PyTorch', 'Python'],
    status: 'planned',
    category: 'AI / ML'
  },
  {
    id: 'computer-vision-module',
    title: 'Computer Vision Module',
    description: 'Object detection and tracking using camera feeds.',
    technologies: ['OpenCV', 'Python', 'C++'],
    status: 'planned',
    category: 'Computer Vision'
  },
  {
    id: 'data-science-analytics',
    title: 'Data Science Analytics',
    description: 'Analyzing telemetry data from the robot for optimization.',
    technologies: ['Python', 'Pandas', 'Jupyter'],
    status: 'planned',
    category: 'Data Science'
  },
  {
    id: 'robotics-experiments',
    title: 'Robotics Experiments',
    description: 'Small-scale tests for kinematics and locomotion.',
    technologies: ['Arduino', 'C++'],
    status: 'planned',
    category: 'Robotics Experiments'
  }
];
