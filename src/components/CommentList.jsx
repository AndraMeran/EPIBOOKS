import { ListGroup } from "react-bootstrap"
import SingleComment from "./SingleComment"



function CommentList({ comments }) {
    console.log(comments)
    return (
        <ListGroup className="comment-list">
            {comments.map(comment => <SingleComment

                key={comment._id} comment={comment} />)}
        </ListGroup>
    )
}

export default CommentList
