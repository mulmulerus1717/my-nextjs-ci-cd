
import { Suspense } from "react";

async function SinglePage({ params }) {
    const { id } = await params;

    const response = await fetch(
        `https://jsonplaceholder.typicode.com/posts/${id}`
    );

    const post = await response.json();

    return (
        <div>
            <h1>Blog Details</h1>
            <p>{post.title}</p>
            <p>{post.body}</p>
        </div>
    );
}

export default function Page({ params }) {
    return (
        <Suspense fallback={<p>Loading blog...</p>}>
            <SinglePage params={params} />
        </Suspense>
    );
}
