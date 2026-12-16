import { useLoaderData } from "react-router";
import { getPosts } from "../db.server";
import PostCard from "../components/PostCard";

export function meta() {
 return [{ title: "blog weblog klada" }];
}

export function loader() {
  return getPosts();
}

export default function Home() {
  const posts = useLoaderData();

  return (
    <main className="max-w-5xl mx-auto p-4">
      <h1 className="text-3xl font-bold my-6">Nejnovější články</h1>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <PostCard key={post.id} id={post.id} title={post.title} bike={post.bike} />
        ))}
      </div>
    </main>
  );
}