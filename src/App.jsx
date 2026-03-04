import './App.css';
import { useState, useEffect } from 'react';
function App() {
const [book, setBook] = useState([]);
useEffect(() => {
   const fetchData = async () => {
     try {
       const response = await fetch("https://sturdy-spork-q7prwwrp9644hxp4p-5000.app.github.dev/books");
       // check status
       if (!response.ok) {
         throw new Error(`HTTP error! Status: ${response.status}`);
       }
       const result = await response.json(); //Parse JSON
       setBook(result.books); // save data to state
     } catch (err) {
       console.log(err.message); //Save error message
     }finally {
      //setLoading(false); //stop loading
     }
   };
   fetchData();
}, []);
const bookList = book.map((b, idx) => (
  <div key={idx} className="book-card">
    <img src={b.image_url} alt={b.title} className="book-image" />
    <div className="book-info">
      <h2 className="book-title">{b.title}</h2>
      <p className="book-author">{b.author}</p>
      <p className="book-price">{b.price}</p>
    </div>
  </div>
));

console.log(book);
return (
  <div className="App">
    <header className="app-header">
      <div className="header-content">
        <h1 className="app-title">Welcome to Anime Ebook</h1>
        <nav className="categories-nav">
          <a href="#" className="cat-link">Fiction</a>
          <a href="#" className="cat-link">Manga</a>
          <a href="#" className="cat-link">Anime Art</a>
          <a href="#" className="cat-link">Light Novels</a>
        </nav>
        <div className="search-box">
          <input type="text" placeholder="Search books..." />
          <button>🔍</button>
        </div>
      </div>
    </header>

    <main className="app-main">
      <div className="books-grid">
        {bookList}
      </div>
    </main>

    <footer className="app-footer">
      <p>© 2026 Anime Ebook. All rights reserved.</p>
    </footer>
  </div>
);
}
export default App;