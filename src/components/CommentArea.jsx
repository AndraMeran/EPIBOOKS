import CommentList from "./CommentList"
import AddComment from "./AddComment"
import { useEffect, useState } from "react"

function CommentArea({ book }) {
    const [comments, setComments] = useState([])

    const fetchComments = async () => {
        try {
            const response = await fetch(
                ` https://striveschool-api.herokuapp.com/api/books/${book.asin}/comments`, {
                headers: {
                    "Authorization": "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2OTc5MjI4YmY1Y2I1ZDAwMTU0ZjQzNjQiLCJpYXQiOjE3NzE2MTM4NjYsImV4cCI6MTc3MjgyMzQ2Nn0.QZccXpoJigb-lru2_XUEdQZeeDia9HOEFLq_1w-P6oQ"
                }
            })
            const data = await response.json()
            setComments(data)
        } catch (error) {
            console.log(error)
        }
    }


    useEffect(() => { fetchComments() }, [])
    return (
        <>
            <AddComment asin={book.asin} />
            <CommentList comments={comments} />
        </>
    )
}

export default CommentArea
