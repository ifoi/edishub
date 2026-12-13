import { useQuery } from '@apollo/client';
import { GET_POSTS } from 'graphql/queries/post.queries';
import Post from 'components/post';

export default function PostsPage() {
  const { loading, error, data } = useQuery(GET_POSTS);
  if (loading) return <p role="status">Loading posts...</p>;
  if (error) return <p role="alert">Posts are unavailable. Please try again later.</p>;
  const posts = data?.posts?.nodes ?? [];
  return (
    <main className="container">
      <h1>Posts</h1>
      {posts.length === 0 && <p>No posts yet.</p>}
      {posts.map(post => <Post key={post.id} post={post} />)}
    </main>
  );
}
