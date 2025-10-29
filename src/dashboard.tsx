/** @jsx createElement */
import { createElement, useState } from './jsx-runtime';
import { Card } from './components';
import { Chart } from './chart';
import { DataService } from './data-service';

const dataService = new DataService();

const Dashboard = () => {
  const [getData, setData] = useState(dataService.generateMockData());
  const [getChartType, setChartType] = useState<'bar' | 'line' | 'pie'>('bar');
  return createElement('div', { className: 'dashboard' },
    createElement('h1', null, 'Dashboard'),
    createElement('select', { onChange: (e: any) => setChartType(e.target.value) },
      createElement('option', null, 'bar'),
      createElement('option', null, 'line'),
      createElement('option', null, 'pie')
    ),
    createElement(Card, { title: 'Chart' },
      createElement(Chart, { data: getData(), type: getChartType() })
    )
  );
};

export { Dashboard };
