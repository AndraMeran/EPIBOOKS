
import 'bootstrap/dist/css/bootstrap.min.css';
import MyNav from './components/MyNav.jsx'
import MyFooter from './components/MyFooter.jsx'
import Welcome from './components/Welcome.jsx'
import AllTheBooks from './components/AllTheBooks.jsx'
import './App.css'
import { useContext, useEffect, useState } from 'react';
import books from './data/romance.json'
import { ThemeContext } from './context/ThemeContextProvider.jsx';
import { Container, Row, Col } from 'react-bootstrap';



function App() {
  //const [search, setSearch] = useState('') ho preso da AllTheBooks lo stato search e lo messo nel genitore comune ai due(navbar e allthebooks). App adesso contiene lo stato e lo passa ai figli per coordinare i componenti. 
  const [filteredBooks, setFilteredBooks] = useState(books)
  const { theme, toggleTheme } = useContext(ThemeContext)
  useEffect(() => {
    console.log(theme)
  }, [theme])

  // toggleTheme()

  return (
    <>
      <MyNav setFilteredBooks={setFilteredBooks} />

      <Welcome />

      <AllTheBooks filteredBooks={filteredBooks} />

      <MyFooter />

    </>
  )
}

export default App
