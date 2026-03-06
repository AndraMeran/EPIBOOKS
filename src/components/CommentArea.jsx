import CommentList from "./CommentList"
import AddComment from "./AddComment"
import { useEffect, useState } from "react"
import './CommentArea.css';

function CommentArea({ asin }) {
    const [comments, setComments] = useState([])

    const fetchComments = async () => {
        try {
            const response = await fetch(
                ` https://striveschool-api.herokuapp.com/api/books/${asin}/comments`, {
                headers: {
                    "Authorization": "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2OTc5MjI4YmY1Y2I1ZDAwMTU0ZjQzNjQiLCJpYXQiOjE3NzI4Mjk0MjIsImV4cCI6MTc3NDAzOTAyMn0.eK_larHM7acPf61OhlxJda5e_aHD75RJvPVpB-0nZ_Q"
                }
            })
            const data = await response.json()
            setComments(data)
        } catch (error) {
            console.log(error)
        }
    }


    useEffect(() => { fetchComments() }, [asin])
    return (
        <>
            <div className="comment-area">
                <AddComment asin={asin} fetchComments={fetchComments} />
                <p>Area di commento</p>
                <div className="comment-list-wrapper">
                    <CommentList comments={comments} />
                </div>

            </div>
        </>
    )
}

export default CommentArea
