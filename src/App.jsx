import MyNav from './components/MyNav.jsx'
import MyFooter from './components/MyFooter.jsx'
import Welcome from './components/Welcome.jsx'
import AllTheBooks from './components/AllTheBooks.jsx'
import './App.css'
import { useContext, useEffect, useState } from 'react';
import books from './data/romance.json'
import { ThemeContext } from './context/ThemeContextProvider.jsx';
import { Container, Row, Col } from 'react-bootstrap';
import { BrowserRouter, Routes, Route } from 'react-router';
import NotFound from './pages/NotFound.jsx';
import BookDetail from './pages/BookDetail.jsx';
import ThemeContextProvider from './context/ThemeContextProvider.jsx'
import BackToTop from './components/BackToTop';




function App() {
  //const [search, setSearch] = useState('') ho preso da AllTheBooks lo stato search e lo messo nel genitore comune ai due(navbar e allthebooks). App adesso contiene lo stato e lo passa ai figli per coordinare i componenti. 
  const [filteredBooks, setFilteredBooks] = useState(books)


  return (
    <>
      <ThemeContextProvider>

        <BrowserRouter>
          <MyNav setFilteredBooks={setFilteredBooks} />
          <Routes>
            <Route path="/" element={<>
              <Welcome />

              <AllTheBooks filteredBooks={filteredBooks} />
            </>} />

            <Route path="/book/:asin" element={<BookDetail />} />


            <Route path="*" element={<NotFound />} />

          </Routes>

        </BrowserRouter>

        <BackToTop />
        <MyFooter />
      </ThemeContextProvider>
    </>
  )
}

export default App
