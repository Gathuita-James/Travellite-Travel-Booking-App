import { Route, Operator, Schedule, Fare } from '../types';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const api = {
  async getRoutes(): Promise<Route[]> {
    await delay(300);
    const response = await fetch('/data/routes.json');
    if (!response.ok) throw new Error('Failed to fetch routes');
    return response.json();
  },

  async getOperators(): Promise<Operator[]> {
    await delay(300);
    const response = await fetch('/data/operators.json');
    if (!response.ok) throw new Error('Failed to fetch operators');
    return response.json();
  },

  async getSchedules(): Promise<Schedule[]> {
    await delay(500);
    const response = await fetch('/data/schedules.json');
    if (!response.ok) throw new Error('Failed to fetch schedules');
    return response.json();
  },

  async getFares(): Promise<Fare[]> {
    await delay(300);
    const response = await fetch('/data/fares.json');
    if (!response.ok) throw new Error('Failed to fetch fares');
    return response.json();
  },

  async getScheduleById(id: string): Promise<Schedule | undefined> {
    const schedules = await this.getSchedules();
    return schedules.find(schedule => schedule.id === id);
  },

  async getFaresByScheduleId(scheduleId: string): Promise<Fare[]> {
    const fares = await this.getFares();
    return fares.filter(fare => fare.scheduleId === scheduleId);
  },
};