import Link from "next/link";

export default async function blogPage(){
    const data = await fetch('https://jsonplaceholder.typicode.com/posts');
    const post = await data.json();
    return <div>
        <br></br><h1>Blog Post</h1><br></br>
        <div className="m-10">{
            post.map((blog)=>{
                return <div><Link href={`/blog/${blog.id}`}><h1><b>{blog.title}</b></h1></Link><p>{blog.body}</p><br></br></div>
            })
        }</div>
    </div>;
}