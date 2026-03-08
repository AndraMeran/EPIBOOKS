
import { Container, Button } from "react-bootstrap"
import { Link } from "react-router"

function NotFound() {
    return (
        <Container className="text-center mt-5 notfound-container">

            <h1 className="display-1">404</h1>

            <h3 className="mb-3">Pagina non trovata</h3>

            <p className="text-muted">
                Ops! Il libro o la pagina che stai cercando non esiste.
            </p>

            <div className="my-4">
                <i className="bi bi-book display-4 text-secondary"></i>
            </div>

            <Link to="/">
                <Button className='btn-not-found' variant="dark">
                    Torna alla libreria
                </Button>
            </Link>

        </Container>
    )
}

export default NotFound
