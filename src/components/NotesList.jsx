import React from 'react';
import NoteItem from './NoteItem';

function groupNotesByMonthYear(notes) {
  const groups = {};

  notes.forEach((note) => {
    const date = new Date(note.createdAt);
    const month = date.toLocaleDateString('id-ID', { month: 'long' });
    const year = date.getFullYear();
    const key = `${month}-${year}`;

    if (!groups[key]) {
      groups[key] = [];
    }
    groups[key].push(note);
  });

  return groups;
}

function formatGroupHeader(key) {
  return key.replace('-', ' ');
}

function NotesList({ notes, onDelete, onArchive, dataTestId = 'notes-list', searchKeyword = '' }) {
  if (!notes || notes.length === 0) {
    return (
      <div className="notes-list" data-testid={dataTestId}>
        <p
          className="notes-list__empty-message"
          data-testid={`${dataTestId}-empty`}
        >
          Tidak ada catatan
        </p>
      </div>
    );
  }

  const groupedNotes = groupNotesByMonthYear(notes);
  const groupKeys = Object.keys(groupedNotes);

  if (groupKeys.length > 1) {
    return (
      <div className="notes-list notes-list--grouped" data-testid={dataTestId}>
        {groupKeys.map((groupKey) => (
          <section
            key={groupKey}
            data-testid={`${groupKey}-group`}
            className="notes-group"
          >
            <div className="notes-group__header">
              <h3 className="notes-group__title">{formatGroupHeader(groupKey)}</h3>
              <span
                className="notes-group__count"
                data-testid={`${groupKey}-group-count`}
              >
                {groupedNotes[groupKey].length} catatan
              </span>
            </div>
            <div className="notes-group__items">
              {groupedNotes[groupKey].map((note) => (
                <NoteItem
                  key={note.id}
                  note={note}
                  onDelete={onDelete}
                  onArchive={onArchive}
                  searchKeyword={searchKeyword}
                />
              ))}
            </div>
          </section>
        ))}
      </div>
    );
  }

  return (
    <div className="notes-list" data-testid={dataTestId}>
      {notes.map((note) => (
        <NoteItem
          key={note.id}
          note={note}
          onDelete={onDelete}
          onArchive={onArchive}
          searchKeyword={searchKeyword}
        />
      ))}
    </div>
  );
}

export default NotesList;
