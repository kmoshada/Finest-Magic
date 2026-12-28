import { useEffect } from 'react';

export function useModalFocus(open) {
  useEffect(() => {
    if (!open) return;
    const modal = document.querySelector('[role="dialog"]');
    const previous = document.activeElement;
    modal.querySelector('.modal-close')?.focus();
    const trap = (event) => {
      if (event.key !== 'Tab') return;
      const items = modal.querySelectorAll('button:enabled, input:not([hidden]):enabled, a[href]');
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };
    modal.addEventListener('keydown', trap);
    return () => {
      modal.removeEventListener('keydown', trap);
      previous?.focus();
    };
  }, [open]);
}
