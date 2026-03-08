
import "bootstrap-icons/font/bootstrap-icons.css"
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { Form } from 'react-bootstrap';
import books from '../data/romance.json'
import InputGroup from 'react-bootstrap/InputGroup';
import Button from 'react-bootstrap/Button';
import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContextProvider";
import ButtonGroup from 'react-bootstrap/ButtonGroup';


function MyNav({ setFilteredBooks }) {

    const { toggleTheme } = useContext(ThemeContext)

    const filterBooks = (event) => {

        const bookArray = books.filter((book) => book.title.toLowerCase().includes(event.target.value.toLowerCase().trim()))
        setFilteredBooks(bookArray)
    }
    //mynav aggiorna7modica l'input- lo stato della ricerca, ma non salva la ricerca. qui modifichiamo lo stato con setSearch
    return <>
        <Navbar className="my-navbar">
            <Container>
                <Navbar.Brand className="brand-navbar" href="#home">EpiBooks</Navbar.Brand>
                <Nav className="me-auto">
                    <Nav.Link className="link-navbar" href="#home">Home</Nav.Link>
                    <Nav.Link className="link-navbar" href="#features">About</Nav.Link>
                    <Nav.Link className="link-navbar" href="#pricing">Browse</Nav.Link>
                </Nav>

                {/* <button onClick={toggleTheme}>Cambia Tema</button> */}

                <InputGroup style={{ maxWidth: "260px" }}>
                    <Form.Control
                        placeholder="Cerca un libro..."
                        onChange={filterBooks}
                    />
                    <Button variant="outline-light">
                        <i className="bi bi-search"></i>
                    </Button>
                </InputGroup>
                <div className="d-flex align-items-center ms-3 gap-2">

                    <Button variant="outline-light" size="sm">
                        <i className="bi bi-heart"></i>
                    </Button>

                    <Button variant="outline-light" size="sm">
                        <i className="bi bi-person"></i>
                    </Button>

                    <Button variant="outline-light" size="sm">
                        <i className="bi bi-cart"></i>
                    </Button>
                    <Button variant="light" size="sm">
                        Login
                    </Button>


                </div>
            </Container>
        </Navbar>


    </>
}
export default MyNav