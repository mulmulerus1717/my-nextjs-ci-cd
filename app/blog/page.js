
import { Suspense } from "react";

async function BlogPosts() {
  const response = await fetch(
    "https://jsonplaceholder.typicode.com/posts"
  );

  const posts = await response.json();

  return (
    <div>
      {posts.map((post) => (
        <h2 key={post.id}>{post.title}</h2>
      ))}
    </div>
  );
}

export default function BlogPage() {
  return (
    <div>
      <h1>All Blog Posts from Docker/CICD/Using AWS</h1>

      <Suspense fallback={<p>Loading blogs...</p>}>
        <BlogPosts />
      </Suspense>
    </div>
  );
}
