import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom'; // 1. Import useNavigate
import SidebarComponent from './SidebarComponent';
import BookListComponent from './BookListComponent';
import { getAllBook } from '../services/LibraryServicce';

const BookGalleryComponent = () => {
  const [books, setBooks] = useState([]);
  const [genre, setGenre] = useState("");
  const [author, setAuthor] = useState("");
  
  const navigate = useNavigate(); 

  useEffect(() => {
    getAllBook(genre, author).then(res => {
      setBooks(res.data);
    }).catch(err => console.error(err));
  }, [genre, author]);

  return (
    <div className="container mt-4">
      <div className="row">
        <SidebarComponent 
          selectedGenre={genre} setSelectedGenre={setGenre}
          selectedAuthor={author} setSelectedAuthor={setAuthor} 
        />
        <div className="col-md-9">
       
          <div className="d-flex justify-content-between align-items-center mb-3">
             <h2 className="text-center">List of Books</h2>
             <button 
                className="btn btn-primary" 
                onClick={() => navigate('/add-book')}
             >
                Add New Book
             </button>
          </div>

          {books.length === 0 ? (
            <div className="alert alert-warning text-center mt-5">
              No books found matching these filters.
            </div>
          ) : (
            <BookListComponent books={books} refreshData={() => setGenre("")} />
          )}
        </div>
      </div>
    </div>
  );
};

export default BookGalleryComponent;
