import { useState, useCallback } from 'react';

/**
 * Reusable toast hook.
 * Returns { toast, showToast, hideToast } for use anywhere in the app.
 */
const useToast = (duration = 3000) => {
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), duration);
  }, [duration]);

  const hideToast = useCallback(() => setToast(null), []);

  return { toast, showToast, hideToast };
};

export default useToast;
