import { useEffect, useState } from "react";
import type { PostType } from "../types/post";
import { Fragment } from "react";
import Post from "./Post";

const AllPosts = () => {

    const [posts, setPosts] = useState<PostType[]>([]);

    useEffect(() => {
        async function fetchPosts():Promise<void> {
            const res = await fetch("https://jsonplaceholder.typicode.com/posts");
            const data: PostType[] = await res.json();
            setPosts(data)
        }

        fetchPosts();
    }, []);

    return (
        <Fragment>
            AllPosts
            {
                posts.map((post) => {
                    return <Post key={post.id} post={post } />
                })
            }
        </Fragment>
    )
}

export default AllPosts;