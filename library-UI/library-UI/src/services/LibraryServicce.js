import axios from "axios";


const REST_API_BASE_URL = 'http://localhost:8080/books';


// export const getAllBook = () => axios.get(REST_API_BASE_URL)

  
// export const deleteBook = (bookId) => axios.delete(REST_API_BASE_URL + '/' + bookId);


export const createBook = (book) => axios.post(REST_API_BASE_URL, book);

export const getAllBook = (genre, author) => {
    let url = REST_API_BASE_URL;
    const params = new URLSearchParams();
    
    if (genre) params.append('genre', genre);
    if (author) params.append('author', author);
    
    const queryString = params.toString();
    if (queryString) url += `?${queryString}`;
    
    return axios.get(url);
};

export const deleteBook = (id) => axios.delete(`${REST_API_BASE_URL}/${id}`);


export const getBookById = (bookId) => axios.get(REST_API_BASE_URL + '/' + bookId);

export const updateBook = (bookId, book) => axios.put(REST_API_BASE_URL + '/' + bookId, book);
