import { useState } from 'react';

const useConfirmation = () => {
  const [confirmation, setConfirmation] = useState({
    isOpen: false,
    message: '',
    onConfirm: null,
    title: ''
  });

  const confirm = (message, onConfirm, title = 'Confirm Action') => {
    setConfirmation({
      isOpen: true,
      message,
      onConfirm: () => {
        onConfirm();
        setConfirmation({ isOpen: false, message: '', onConfirm: null, title: '' });
      },
      title
    });
  };

  const closeConfirmation = () => {
    setConfirmation({ isOpen: false, message: '', onConfirm: null, title: '' });
  };

  return { confirmation, confirm, closeConfirmation };
};

export default useConfirmation;