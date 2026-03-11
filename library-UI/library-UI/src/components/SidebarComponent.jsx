import React from 'react';

const SidebarComponent = ({ selectedGenre, setSelectedGenre, selectedAuthor, setSelectedAuthor }) => {
  const genres = ['Fiction', 'Dystopian', 'Fantasy', 'Science', 'Classic'];
  const authors = ['George Orwell', 'J.R.R. Tolkien', 'Aldous Huxley', 'F. Scott Fitzgerald'];

  const handleAuthorClick = (author) => {
    // Toggle logic: if clicking same author, clear it.
    if (selectedAuthor === author) {
      setSelectedAuthor("");
    } else {
      setSelectedAuthor(author);
    }
  };

  return (
    <div className="col-md-3 border-end">
      <h5>Filters</h5>
      <hr />
      <h6>Genre</h6>
      <ul className="list-group mb-3">
        {genres.map(g => (
          <li 
            key={g} 
            className={`list-group-item ${selectedGenre === g ? 'active' : ''}`}
            onClick={() => setSelectedGenre(g)}
            style={{ cursor: 'pointer' }}
          >
            {g}
          </li>
        ))}
        <li className="list-group-item text-danger" onClick={() => setSelectedGenre("")}>Clear Genre</li>
      </ul>

      <h6>Author</h6>
      <ul className="list-group">
        {authors.map(a => (
          <li 
            key={a} 
            className={`list-group-item ${selectedAuthor === a ? 'active' : ''}`}
            onClick={() => handleAuthorClick(a)}
            style={{ cursor: 'pointer' }}
          >
            {a}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default SidebarComponent;
