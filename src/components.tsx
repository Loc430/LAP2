/** @jsx createElement */
import { createElement, VNode } from './jsx-runtime';

interface CardProps {
  title?: string;
  children: (VNode | string | number)[];
  className?: string;
  onClick?: () => void;
}

const Card = ({ title, children, className, onClick }: CardProps) => {
  return createElement('div', { className: `card ${className || ''}`, onClick },
    title && createElement('h3', null, title),
    ...children
  );
};

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: (VNode | string | number)[];
}

const Modal = ({ isOpen, onClose, title, children }: ModalProps) => {
  if (!isOpen) return null;
  const handleOverlayClick = (e: any) => {
    if (e.target === e.currentTarget) onClose();
  };
  return createElement('div', { className: 'modal-overlay', onClick: handleOverlayClick },
    createElement('div', { className: 'modal-content' },
      title && createElement('h2', null, title),
      ...children,
      createElement('button', { onClick: onClose }, 'Close')
    )
  );
};

interface FormProps {
  onSubmit: (e: any) => void;
  children: (VNode | string | number)[];
  className?: string;
}

const Form = ({ onSubmit, children, className }: FormProps) => {
  const handleSubmit = (e: any) => {
    e.preventDefault();
    onSubmit(e);
  };
  return createElement('form', { onSubmit: handleSubmit, className },
    ...children
  );
};

interface InputProps {
  type?: string;
  value: string;
  onChange: (e: any) => void;
  placeholder?: string;
  className?: string;
}

const Input = ({ type = 'text', value, onChange, placeholder, className }: InputProps) => {
  return createElement('input', { type, value, onChange, placeholder, className });
};

export { Card, Modal, Form, Input };
