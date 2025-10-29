/** @jsx createElement */
import { createElement } from './jsx-runtime';
import { DataPoint } from './data-service';

interface ChartProps {
  data: DataPoint[];
  type: 'bar' | 'line' | 'pie';
}

const Chart = ({ data, type }: ChartProps) => {
  const ref = (el: any) => {
    if (el) {
      const ctx = el.getContext('2d');
      if (ctx) {
        ctx.clearRect(0, 0, el.width, el.height);
        if (type === 'bar') {
          const width = el.width / data.length;
          data.forEach((d, i) => {
            ctx.fillRect(i * width, el.height - d.value, width - 10, d.value);
          });
        }
      }
    }
  };
  return createElement('canvas', { ref, width: 400, height: 300 });
};

export { Chart };
