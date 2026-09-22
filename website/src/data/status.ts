export interface PhaseStatus {
  number: number;
  name: string;
}

export interface WeekStatus {
  number: number;
  name: string;
}

export interface CurrentStatus {
  phase: PhaseStatus;
  week: WeekStatus;
  current: string;
}

export const currentStatus: CurrentStatus = {
  phase: {
    number: 0,
    name: 'Robotics Foundation',
  },
  week: {
    number: 2,
    name: 'Electronics & Electricity',
  },
  current: 'Electronic Components',
};
