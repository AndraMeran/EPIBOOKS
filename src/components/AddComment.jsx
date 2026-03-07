import { useEffect, useState } from "react"
import { Row } from "react-bootstrap"
import { Form } from "react-bootstrap"
import { Col } from "react-bootstrap"
import { Button } from "react-bootstrap"

function AddComment({ asin, fetchComments }) {
    const [formData, setFormData] = useState({
        comment: '',
        rate: '',
        elementId: asin


    })

    const handleChange = (event) => {
        console.log(event)
        setFormData({
            ...formData,
            [event.target.name]: event.target.value
        })
    }
    useEffect(() => {
        setFormData((prev) => ({
            ...prev,
            elementId: asin
        }))
    }, [asin])


    const handleSubmit = async (event) => {
        event.preventDefault()

        try {
            const response = await fetch(
                `https://striveschool-api.herokuapp.com/api/comments`,
                {
                    headers: {
                        Authorization:
                            "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2OTc5MjI4YmY1Y2I1ZDAwMTU0ZjQzNjQiLCJpYXQiOjE3NzI4Mjk0MjIsImV4cCI6MTc3NDAzOTAyMn0.eK_larHM7acPf61OhlxJda5e_aHD75RJvPVpB-0nZ_Q",

                        "Content-Type": "application/json"
                    },
                    method: 'POST',
                    body: JSON.stringify(formData)
                },
            );
            if (response.ok) {
                fetchComments()
                setFormData({
                    comment: '',
                    rate: '',
                    elementId: asin
                })
            }
        } catch (error) {
            console.log(error)
        }
    }

    return (
        <Form onSubmit={handleSubmit}>
            <Row className="mb-3">
                <Form.Group as={Col} md="12" controlId="comment">
                    <div className="d-flex justify-content-center">
                        <h4>Lascia un tuo commento</h4>
                    </div>

                    <Form.Label className="mt-3">Comment</Form.Label>
                    <Form.Control
                        required
                        type="text"
                        placeholder=""
                        name="comment"
                        value={formData.comment}
                        onChange={handleChange}
                    />

                </Form.Group>
                <Form.Group as={Col} md="12" controlId="rate">
                    <Form.Label className="mt-3">Rate</Form.Label>
                    <Form.Control
                        required
                        type="number"
                        min="1"
                        max="5"
                        placeholder=""
                        name="rate"
                        value={formData.rate}
                        onChange={handleChange}
                    />

                </Form.Group>
                <div className="d-flex justify-content-center">
                    <Button className='btn-add-comment w-auto mt-3' type="submit">Aggiungi</Button>
                </div>
            </Row>
        </Form>
    )
}

export default AddComment
