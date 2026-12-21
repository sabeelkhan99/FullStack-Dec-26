import type { PostType } from "../types/post"

interface PostProps {
    post: PostType
}

const Post = (props: PostProps) => {
    const { post } = props;
    return (
        <article>
            <h2>{post.title}</h2>
            <p>{ post.body }</p>
        </article>
    )
}

export default Post