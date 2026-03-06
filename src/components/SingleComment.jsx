import { ListGroup } from "react-bootstrap"
import RatingStar from "./RatingStar"
import './CommentArea.css'

function SingleComment({ comment }) {
    const maxStars = 5;
    return (
        <div>
            <ListGroup.Item data-testid='commento'
                className="comment-card">
                <div className="comment-author">{comment.author}</div>
                <div className="comment-text">{comment.comment}</div>
                <RatingStar rate={comment.rate} />
            </ListGroup.Item>

            {/* <ListGroup.Item>{comment.comment} {comment.rate}</ListGroup.Item> */}

        </div>
    )
}

export default SingleComment
