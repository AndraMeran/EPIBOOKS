import Card from "react-bootstrap/Card";


function DefaultSidebar() {
    return (
        <Card className="default-sidebar shadow-sm text-center  p-3">
            <Card.Body>
                <img
                    src="https://cdn-icons-png.flaticon.com/512/3145/3145765.png"
                    alt="books"
                    className="sidebar-icon mt-5"
                />
                <h5 className="text-default-sidebar fw-bold mt-3">Scegli un libro</h5>

                <p className="text-default-sidebar mt-5">
                    Seleziona un libro dalla lista a sinistra per vedere i commenti
                    o aggiungerne uno nuovo.
                </p>

                <ul className="text text-start mt-3 sidebar-tips">
                    <li>🔍 Usa la barra di ricerca per trovare il tuo libro preferito.</li>
                    <li>⭐ Clicca su un libro per leggere o aggiungere commenti.</li>
                    <li>💬 Lascia recensioni per aiutare altri lettori.</li>
                </ul>

                <p className="text-default-sidebar mt-4">
                    “Ogni libro è un’avventura: scegli il tuo prossimo viaggio a sinistra!”
                </p>
            </Card.Body>
        </Card>
    );
}

export default DefaultSidebar;
