export interface DataPoint {
  label: string;
  value: number;
}

export class DataService {
  generateMockData(): DataPoint[] {
    return [
      { label: 'A', value: Math.random() * 100 },
      { label: 'B', value: Math.random() * 100 },
      { label: 'C', value: Math.random() * 100 },
    ];
  }

  simulateRealTimeUpdate(callback: (data: DataPoint[]) => void) {
    setInterval(() => callback(this.generateMockData()), 5000);
  }

  filterByCategory(data: DataPoint[], category: string): DataPoint[] {
    return data.filter(d => d.label === category);
  }
}
