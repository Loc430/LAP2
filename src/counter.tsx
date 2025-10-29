/** @jsx createElement */
import { createElement, useState, VNode } from './jsx-runtime';

interface ButtonProps {
  onClick?: () => void;
  children: (VNode | string | number)[];
  className?: string;
}

const Button = ({ onClick, children, className }: ButtonProps) => {
  return createElement('button', { onClick, className }, ...children);
};

interface CounterProps {
  initialCount?: number;
}

const Counter = ({ initialCount = 0 }: CounterProps) => {
  const [getCount, setCount] = useState(initialCount);
  const increment = () => setCount(getCount() + 1);
  const decrement = () => setCount(getCount() - 1);
  const reset = () => setCount(initialCount);
  return createElement('div', { className: 'counter' },
    createElement('h2', null, `Count: ${getCount()}`),
    createElement('div', { className: 'buttons' },
      createElement(Button, { onClick: increment }, '+'),
      createElement(Button, { onClick: decrement }, '-'),
      createElement(Button, { onClick: reset }, 'Reset')
    )
  );
};

export { Counter };
