import { Link, useLoaderData } from "react-router";
import { getPost } from "../data";

export function loader({ params }) {
  const post = getPost(params.id);
  if (!post) {
    throw new Response("Článek nenalezen", { status: 404 });
  }
  return post;
}

export function meta({ data }) {
  return [{ title: data ? data.title : "Nenalezeno" }];
}

export default function Post() {
  const post = useLoaderData();

  return (
    <main className="p-6">
      <Link to="/" className="text-blue-600 underline">← Zpět</Link>
      <h1 className="text-3xl font-bold my-4">{post.title}</h1>
      <p className="text-gray-500 mb-4">Motorka: {post.bike}</p>
      <p>{post.content}</p>
    </main>
  );
}