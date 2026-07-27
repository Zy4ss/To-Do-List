import React from 'react';

function NoteActionButton({ variant, onClick, dataTestId, children }) {
  const classNameMap = {
    delete: 'note-item__delete-button',
    archive: 'note-item__archive-button',
  };

  return (
    <button
      className={classNameMap[variant] || ''}
      type="button"
      onClick={onClick}
      data-testid={dataTestId}
    >
      {children}
    </button>
  );
}

export default NoteActionButton;
