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
        console.log(formData)
    }, [formData])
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
            fetchComments()
        } catch (error) {
            console.log(error)
        }
    }

    return (
        <Form>
            <Row className="mb-3">
                <Form.Group as={Col} md="12" controlId="comment">
                    <Form.Label>Comment</Form.Label>
                    <Form.Control
                        required
                        type="text"
                        placeholder="comment"
                        name="comment"
                        onChange={handleChange}
                    />

                </Form.Group>
                <Form.Group as={Col} md="12" controlId="rate">
                    <Form.Label>Rate</Form.Label>
                    <Form.Control
                        required
                        type="text"
                        placeholder="rate"
                        name="rate"
                        onChange={handleChange}
                    />

                </Form.Group>
                <Button onClick={handleSubmit} type="submit">Submit form</Button>
            </Row>
        </Form>
    )
}

export default AddComment
