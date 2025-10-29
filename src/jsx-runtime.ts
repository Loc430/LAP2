export interface VNode {
  type: string | ComponentFunction;
  props: Record<string, any>;
  children: (VNode | string | number)[];
}

export interface ComponentProps {
  children?: (VNode | string | number)[];
  [key: string]: any;
}

export type ComponentFunction = (props: ComponentProps) => VNode | null;

export function createElement(
  type: string | ComponentFunction,
  props: Record<string, any> | null,
  ...children: (VNode | string | number | null)[]
): VNode {
  const effectiveProps = props || {};
  const flatChildren = children.flat().filter((child): child is VNode | string | number => child != null);
  return { type, props: effectiveProps, children: flatChildren };
}

export function createFragment(
  props: Record<string, any> | null,
  ...children: (VNode | string | number | null)[]
): VNode {
  return createElement('fragment', props, ...children);
}

export function renderToDOM(vnode: VNode | string | number | null): Node {
  if (vnode == null) {
    return document.createDocumentFragment();
  }
  if (typeof vnode === 'string' || typeof vnode === 'number') {
    return document.createTextNode(String(vnode));
  }
  if (vnode.type === 'fragment') {
    const fragment = document.createDocumentFragment();
    vnode.children.forEach(child => fragment.appendChild(renderToDOM(child)));
    return fragment;
  }
  if (typeof vnode.type === 'function') {
    const component = vnode.type as ComponentFunction;
    const rendered = component({ ...vnode.props, children: vnode.children });
    return renderToDOM(rendered);
  }
  const element = document.createElement(vnode.type as string);
  for (const [key, value] of Object.entries(vnode.props || {})) {
    if (key === 'className') {
      element.className = value;
    } else if (key === 'style') {
      if (typeof value === 'string') element.style.cssText = value;
      else if (typeof value === 'object') Object.assign(element.style, value);
    } else if (key.startsWith('on') && typeof value === 'function') {
      const eventName = key.slice(2).toLowerCase();
      element.addEventListener(eventName, value);
    } else if (key === 'ref' && typeof value === 'function') {
      value(element);
    } else if (typeof value === 'boolean') {
      if (value) element.setAttribute(key, '');
    } else {
      element.setAttribute(key, value);
    }
  }
  vnode.children.forEach(child => element.appendChild(renderToDOM(child)));
  return element;
}

export let rootRender: () => void = () => {};

export function mount(vnode: VNode, container: HTMLElement): void {
  const render = () => {
    stateIndex = 0;
    const dom = renderToDOM(vnode);
    container.replaceChildren(dom);
  };
  rootRender = render;
  render();
}

let currentState: any[] = [];
let stateIndex = 0;

export function useState<T>(initialValue: T): [() => T, (newValue: T) => void] {
  const index = stateIndex++;
  if (currentState[index] === undefined) currentState[index] = initialValue;
  const getValue = () => currentState[index];
  const setValue = (newValue: T) => {
    currentState[index] = newValue;
    rootRender();
  };
  return [getValue, setValue];
}
