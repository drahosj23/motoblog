import { Link, useLoaderData } from "react-router";
import { getPosts } from "../data";

export function meta() {
  return [{ title: "MotoBlog" }];
}

export function loader() {
  return getPosts();
}

export default function Home() {
  const posts = useLoaderData();

  return (
    <main className="p-6">
      <h1 className="text-3xl font-bold mb-4">MotoBlog</h1>
      <ul>
        {posts.map((post) => (
          <li key={post.id} className="mb-2">
            <Link to={`/clanek/${post.id}`} className="text-blue-600 underline">
              {post.title}
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}