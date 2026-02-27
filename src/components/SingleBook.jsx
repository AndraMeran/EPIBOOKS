import Col from 'react-bootstrap/Col';
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import { useState } from 'react';
import CommentArea from './CommentArea';

function SingleBook({ book, selectBook, selected }) {
    console.log(selected)

    return (
        <Col sm={6} md={4} lg={3}>
            <Card
                className={`h-100 shadow-sm book-card ${selected == book.asin ? "border border-2 border-danger" : ""
                    } `}
            >
                <Card.Img
                    variant="top"
                    src={book.img}
                    onClick={() => selectBook(book)}
                    className="book-img"
                />

                <Card.Body className="d-flex flex-column">
                    <Card.Title className="fs-6">{book.title}</Card.Title>

                    <Card.Text className="text-muted mb-3">
                        € {book.price}
                    </Card.Text>

                    <div className="mt-auto">
                        <Button className="btn-card" variant="outline-secondary" size="sm">
                            Dettagli
                        </Button>
                    </div>


                </Card.Body>
            </Card>
        </Col>
    )
}

export default SingleBook