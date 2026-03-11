import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom'; // 1. Import useParams
import { createBook, getBookById, updateBook } from '../services/LibraryServicce';

const BookSubmissionComponent = () => {
    const [title, setTitle] = useState('');
    const [author, setAuthor] = useState('');
    const [genre, setGenre] = useState('');
    const [pages, setPages] = useState('');
    const [publishYear, setPublishYear] = useState('');

    const { id } = useParams(); // 2. Get the ID from the URL
    const navigate = useNavigate();

    // 3. If editing, fetch the book data on load
    useEffect(() => {
        if (id) {
            getBookById(id).then((response) => {
                const b = response.data;
                setTitle(b.title);
                setAuthor(b.author);
                setGenre(b.genre);
                setPages(b.pages);
                setPublishYear(b.publishYear);
            }).catch(error => console.error(error));
        }
    }, [id]);

    const saveOrUpdateBook = (e) => {
        e.preventDefault();
        const book = { title, author, genre, pages, publishYear };

        if (id) {
            // 4. If ID exists, call update
            updateBook(id, book).then(() => navigate('/'))
                .catch(error => console.error(error));
        } else {
            // 5. If no ID, call create
            createBook(book).then(() => navigate('/'))
                .catch(error => console.error(error));
        }
    }

    return (
        <div className="container mt-5">
          <div className="row justify-content-center">
            <div className="card col-md-6 shadow">
              {/* Dynamic Title based on if ID exists */}
              <h2 className="text-center mt-3">{id ? 'Update Book' : 'Add New Book'}</h2>
              
              <div className="card-body">
                <form>
                  {/* 1. Title Input */}
                  <div className="mb-3 text-start">
                    <label className="form-label fw-bold">Title:</label>
                    <input type="text" className="form-control" placeholder="Enter Book Title"
                      value={title} onChange={(e) => setTitle(e.target.value)} />
                  </div>
      
                  {/* 2. Author Input */}
                  <div className="mb-3 text-start">
                    <label className="form-label fw-bold">Author:</label>
                    <input type="text" className="form-control" placeholder="Enter Author Name"
                      value={author} onChange={(e) => setAuthor(e.target.value)} />
                  </div>
      
                  {/* 3. Genre & Pages (Side by Side) */}
                  <div className="row">
                    <div className="col-md-6 mb-3 text-start">
                      <label className="form-label fw-bold">Genre:</label>
                      <select className="form-select" value={genre} onChange={(e) => setGenre(e.target.value)}>
                        <option value="">Select...</option>
                        <option value="Fiction">Fiction</option>
                        <option value="Dystopian">Dystopian</option>
                        <option value="Fantasy">Fantasy</option>
                        <option value="Science">Science</option>
                      </select>
                    </div>
                    <div className="col-md-6 mb-3 text-start">
                      <label className="form-label fw-bold">Pages:</label>
                      <input type="number" className="form-control"
                        value={pages} onChange={(e) => setPages(e.target.value)} />
                    </div>
                  </div>
      
                  {/* 4. Publish Year */}
                  <div className="mb-3 text-start">
                    <label className="form-label fw-bold">Publish Year:</label>
                    <input type="number" className="form-control"
                      value={publishYear} onChange={(e) => setPublishYear(e.target.value)} />
                  </div>
      
                  {/* 5. Buttons */}
                  <div className="d-flex gap-2 mt-4">
                    <button className="btn btn-success flex-grow-1" onClick={saveOrUpdateBook}>
                      {id ? 'Update' : 'Save'}
                    </button>
                    <button className="btn btn-danger flex-grow-1" onClick={() => navigate('/')}>
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      );
      
    }
export default BookSubmissionComponent;