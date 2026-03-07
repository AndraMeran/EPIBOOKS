
import Alert from 'react-bootstrap/Alert';

function Welcome() {
    return (
        <>
            <div className="welcome-section">
                <div className="welcome-overlay">
                    <h2>Benvenuto nella mia libreria</h2>
                    <p>
                        Scopri tanti libri interessanti e lascia una recensione.
                        <br />
                        Seleziona un libro per vedere i commenti o aggiungerne uno.
                    </p>
                </div>
            </div>
            {/* <Alert className="welcome text-center">
                <h2>Benvenuto nella mia libreria</h2>
                <p className="text-center text-muted">Scopri i nostri libri e lascia una recensione nella sezione commenti.</p>

            </Alert> */}
        </>
    )
}
export default Welcome