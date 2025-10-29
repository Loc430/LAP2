/** @jsx createElement */
import { createElement, useState, VNode } from './jsx-runtime';

interface Todo {
  id: number;
  text: string;
  completed: boolean;
  createdAt: Date;
}

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
}

const TodoItem = ({ todo, onToggle, onDelete }: TodoItemProps) => {
  const style = todo.completed ? { textDecoration: 'line-through' } : {};
  return createElement('li', null,
    createElement('input', { type: 'checkbox', checked: todo.completed, onChange: () => onToggle(todo.id) }),
    createElement('span', { style }, todo.text),
    createElement('button', { onClick: () => onDelete(todo.id) }, 'Delete')
  );
};

interface AddTodoFormProps {
  onAdd: (text: string) => void;
}

const AddTodoForm = ({ onAdd }: AddTodoFormProps) => {
  const [getText, setText] = useState('');
  const handleSubmit = (e: any) => {
    e.preventDefault();
    if (getText()) {
      onAdd(getText());
      setText('');
    }
  };
  return createElement('form', { onSubmit: handleSubmit },
    createElement('input', { type: 'text', value: getText(), onChange: (e: any) => setText(e.target.value), placeholder: 'Add new todo' }),
    createElement('button', { type: 'submit' }, 'Add')
  );
};

const TodoApp = () => {
  const [getTodos, setTodos] = useState<Todo[]>([]);
  const addTodo = (text: string) => {
    const newTodo: Todo = { id: Date.now(), text, completed: false, createdAt: new Date() };
    setTodos([...getTodos(), newTodo]);
  };
  const toggleTodo = (id: number) => {
    setTodos(getTodos().map(todo => todo.id === id ? { ...todo, completed: !todo.completed } : todo));
  };
  const deleteTodo = (id: number) => {
    setTodos(getTodos().filter(todo => todo.id !== id));
  };
  const todos = getTodos();
  const completedCount = todos.filter(t => t.completed).length;
  return createElement('div', null,
    createElement('h1', null, 'Todo App'),
    createElement(AddTodoForm, { onAdd: addTodo }),
    createElement('ul', null, todos.map(todo => createElement(TodoItem, { todo, onToggle: toggleTodo, onDelete: deleteTodo }))),
    createElement('p', null, `Total: ${todos.length} | Completed: ${completedCount}`)
  );
};

export { TodoApp };
