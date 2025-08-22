// import { useEffect, useState } from "react"

import Link from "next/link";
import Todo from "../components/todo";

export default async function PostsPage() {
  const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
    next: {
      revalidate: 120,
    },
  });
  const posts = await response.json();

  const postsJSX = posts.map((post) => {
    return (
        <div key={post.id} className="my-12 bg-gray-800 w-7/10">
        <Link href={`/posts/${post.id}`}>
        <h1>{post.title}</h1>
        <p>{post.body}</p>
        <hr />
        </Link>
      </div>
    );
  });

  console.log(posts);
  return (
    <div>
      <h1>Posts Page</h1>

      <div className=" flex justify-center items-center flex-col">{postsJSX}</div>

      {/* <h2>{todo.title}</h2> */}

      {/* <div>
        <Todo />
      </div> */}
    </div>
  );
}
