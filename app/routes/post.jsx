import { Link, useLoaderData } from "react-router";
import { getPost } from "../db.server";

export async function loader({ params }) {
  const post = await getPost(params.id);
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
    <main className="max-w-6xl mx-auto px-4 py-12">
      <Link to="/" className="text-orange-600 font-semibold">← Zpět</Link>
      <h1 className="text-4xl font-black uppercase my-4">{post.title}</h1>
      <p className="text-stone-500 mb-6">Motorka: {post.bike}</p>
      <p>{post.content}</p>
    </main>
  );
}