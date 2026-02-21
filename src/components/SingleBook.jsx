import Col from 'react-bootstrap/Col';
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import { useState } from 'react';
import CommentArea from './CommentArea';

function SingleBook({ book }) {
    const [selected, setSelected] = useState(false)


    const selectBook = (event) => {
        setSelected(!selected)
    }

    return (
        <Col sm={6} md={4} lg={3}>
            <Card>
                <Card.Img variant="top" src={book.img} onClick={selectBook} className={selected ? 'border border-3 border-danger' : ''} />
                <Card.Body>
                    <Card.Title>{book.title}</Card.Title>
                    <Card.Text>
                        € {book.price}
                    </Card.Text>
                    <Button variant="primary">Go somewhere</Button>
                    {selected && <CommentArea book={book} />}
                </Card.Body>
            </Card>
        </Col>
    )
}

export default SingleBook
