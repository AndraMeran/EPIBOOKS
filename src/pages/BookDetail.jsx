import { useParams } from "react-router"
import books from '../data/romance.json'
import { useEffect, useState } from "react"
import CommentArea from "../components/CommentArea"
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { Container } from "react-bootstrap";



function BookDetail() {
    const { asin } = useParams()
    const [book, setBook] = useState()

    useEffect(() => {
        const selectedBook = books.find((book) => {
            return asin == book.asin
        })
        setBook(selectedBook)
        console.log(selectedBook)
    }, [asin])

    return (
        <>
            {book &&
                <Container className="book-detail-container">
                    <Card className="mb-4 shadow-sm">
                        <Card.Img
                            variant="top"
                            src={book.img}
                            className="book-detail-img"
                        />
                        <Card.Body>
                            <Card.Title className="fs-5">{book.title}</Card.Title>
                            <Card.Text className="text-muted mb-3">
                                € {book.price}
                            </Card.Text>
                        </Card.Body>
                    </Card>

                    <CommentArea asin={book.asin} />
                </Container>
            }
        </>

    )
}

export default BookDetail
