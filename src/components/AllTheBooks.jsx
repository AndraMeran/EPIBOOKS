// import books from '../data/romance.json'
import Container from 'react-bootstrap/Container';
import { Row, Col } from 'react-bootstrap';
import SingleBook from './SingleBook';
import Form from 'react-bootstrap/Form';
import InputGroup from 'react-bootstrap/InputGroup';
import { useState } from 'react';
import CommentArea from './CommentArea';
import DefaultSidebar from './DefaultSidebar';



function AllTheBooks({ filteredBooks }) {

    const [selected, setSelected] = useState()


    const selectBook = (book) => {
        setSelected(book.asin)
    }

    return (
        <Container className="py-4">

            <Row className="align-items-start">
                <Col sm={8}>
                    <h1 className="text-center mb-4 fw-semibold"> </h1>

                    <Row className="g-4">
                        {filteredBooks.map((myBook) => (
                            <SingleBook key={myBook.asin} book={myBook} selected={selected} selectBook={selectBook} />
                        ))}
                    </Row>
                </Col>


                <Col sm={4} className="d-flex flex-column">
                    {/* {selected && <CommentArea asin={selected} />} */}
                    {selected ? (
                        <CommentArea asin={selected} />
                    ) : (
                        <DefaultSidebar />
                    )}
                </Col>
            </Row>



        </Container>
    )
}

export default AllTheBooks