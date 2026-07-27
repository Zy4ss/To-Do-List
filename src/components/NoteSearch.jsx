import React from 'react';

function NoteSearch({ onSearch }) {
  const [searchKeyword, setSearchKeyword] = React.useState('');

  const onSearchChangeEventHandler = (event) => {
    const keyword = event.target.value;
    setSearchKeyword(keyword);
    onSearch(keyword);
  };

  const onClearHandler = () => {
    setSearchKeyword('');
    onSearch('');
  };

  return (
    <div className="note-search" data-testid="note-search">
      <input
        type="text"
        placeholder="Cari catatan ..."
        value={searchKeyword}
        onChange={onSearchChangeEventHandler}
        data-testid="note-search-input"
      />
      {searchKeyword && (
        <button
          className="note-search__clear"
          onClick={onClearHandler}
          type="button"
        >
          &times;
        </button>
      )}
    </div>
  );
}

export default NoteSearch;
