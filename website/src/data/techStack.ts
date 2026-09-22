export interface TechItem {
  name: string;
  icon?: string;
}

export interface TechCategory {
  category: string;
  items: TechItem[];
}

export const techStack: TechCategory[] = [
  {
    category: 'Robotics',
    items: [
      { name: 'Arduino', icon: 'cpu' },
      { name: 'Raspberry Pi', icon: 'server' },
      { name: 'Servo Motors', icon: 'settings' },
      { name: 'Sensors', icon: 'eye' }
    ]
  },
  {
    category: 'Electronics',
    items: [
      { name: 'Circuit Design', icon: 'git-branch' },
      { name: 'PCB', icon: 'layout' },
      { name: 'Power Systems', icon: 'zap' }
    ]
  },
  {
    category: 'AI & Machine Learning',
    items: [
      { name: 'TensorFlow', icon: 'brain' },
      { name: 'PyTorch', icon: 'brain' },
      { name: 'Computer Vision', icon: 'camera' }
    ]
  },
  {
    category: 'Software',
    items: [
      { name: 'Python', icon: 'code' },
      { name: 'C++', icon: 'code' },
      { name: 'ROS', icon: 'box' },
      { name: 'Next.js', icon: 'globe' }
    ]
  },
  {
    category: 'Tools',
    items: [
      { name: 'Git', icon: 'github' },
      { name: 'Linux', icon: 'terminal' },
      { name: 'CAD', icon: 'pen-tool' }
    ]
  }
];
