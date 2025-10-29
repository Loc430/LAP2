import { createElement, mount } from './jsx-runtime';
import { Dashboard } from './dashboard';

const app = createElement(Dashboard, {});
mount(app, document.getElementById('root')!);
