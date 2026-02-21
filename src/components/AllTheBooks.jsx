import books from '../data/romance.json'
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import SingleBook from './SingleBook';
import Form from 'react-bootstrap/Form';
import InputGroup from 'react-bootstrap/InputGroup';
import { useState } from 'react';



function AllTheBooks() {
    const [search, setSearch] = useState('')
    const [filteredBooks, setFilteredBooks] = useState(books)

    //le funzioni dentro i componenti si scivono dopo gli stati e prima di return 
    //dentro i componenti è meglio scrivere le funzioni in forma arrow function
    const filterBooks = (event) => {
        //console.log(event.target.value)
        setSearch(event.target.value)
        const bookArray = books.filter((book) => book.title.toLowerCase().includes(event.target.value.toLowerCase().trim()))
        setFilteredBooks(bookArray)
    }


    return (
        <Container>
            <InputGroup className="mb-3">

                <Form.Control
                    placeholder="Cerca"
                    onKeyUp={filterBooks}
                //si può usare anche onChange al posto di onKeyUp
                />
            </InputGroup>
            <Row>
                {filteredBooks.map((myBook) => (
                    <SingleBook key={myBook.asin} book={myBook} />
                ))}
            </Row>
        </Container>
    )
}
export default AllTheBooks