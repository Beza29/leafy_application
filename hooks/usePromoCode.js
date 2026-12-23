import { useState } from 'react';
import { findPromo } from '../utils/promo';

export function usePromoCode() {
  const [input, setInput] = useState('');
  const [applied, setApplied] = useState(null);
  const [error, setError] = useState(null);

  const changeInput = (text) => {
    setInput(text);
    setError(null);
  };

  const apply = () => {
    if (input.trim() === '') {
      setError('Enter a promo code.');
      return;
    }
    const promo = findPromo(input);
    if (!promo) {
      setError('This promo code is not valid.');
      return;
    }
    setApplied(promo);
    setInput('');
    setError(null);
  };

  const remove = () => {
    setApplied(null);
    setError(null);
  };

  return { input, changeInput, applied, error, apply, remove };
}
