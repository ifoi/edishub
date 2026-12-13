export interface PostProps {
  post: { title?: string | null; content?: string | null };
}

export default function Post({ post }: PostProps) {
  return (
    <article>
      <h2>{post.title}</h2>
      <div dangerouslySetInnerHTML={{ __html: post.content ?? '' }} />
    </article>
  );
}
