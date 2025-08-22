async function PostDetails({ postId }) {
  
  await new Promise((resolve) => {
    setTimeout(() => {
        resolve()
    }, 2000);
  })
  const response = await fetch(
    `https://jsonplaceholder.typicode.com/posts/${postId}`,
    {
      next: {
        revalidate: 120,
      },
    }
  );
  const post = await response.json();
  return (
    <div>

      <div>
        <h1>{post.title}</h1>
        <p className="text-gray-500">{post.body}</p>
      </div>
    </div>
  );
}

export default PostDetails;
