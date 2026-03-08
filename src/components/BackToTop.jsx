
import { useState, useEffect } from "react";
import Button from "react-bootstrap/Button";

function BackToTop() {
    const [visible, setVisible] = useState(false);

    const toggleVisibility = () => {
        if (window.scrollY > 900) {
            setVisible(true);
        } else {
            setVisible(false);
        }
    };

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
        });
    };

    useEffect(() => {
        window.addEventListener("scroll", toggleVisibility);
        return () => window.removeEventListener("scroll", toggleVisibility);
    }, []);

    return (
        <>
            {visible && (
                <Button
                    className="back-to-top"
                    onClick={scrollToTop}
                    variant="secondary"
                >
                    Torna su
                </Button>
            )}
        </>
    );
}

export default BackToTop;
