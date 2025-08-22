import { Suspense } from 'react';
import PostDetails from '@/app/components/postDetails';

async function PostDetailsPage({ params }) {
  const postId = params.postId;
  const loadingJSX=(<div><h1>Loading...</h1></div>)
  return (
    <div>
      <h1>Post Details</h1>
      <Suspense fallback={loadingJSX}>
    <PostDetails postId ={postId}/>
      </Suspense>
      
    </div>
  );
}

export default PostDetailsPage;
