import {
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  isRouteErrorResponse,
} from "react-router";
import Header from "./components/Header";
import Footer from "./components/Footer";
import "./app.css";

export function Layout({ children }) {
  return (
    <html lang="cs">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body className="min-h-screen flex flex-col">
        <Header />
        <div className="flex-1">{children}</div>
        <Footer />
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}

export function ErrorBoundary({ error }) {
  const text = isRouteErrorResponse(error) && error.status === 404
    ? "Stránka nebo článek neexistuje."
    : "Něco se pokazilo.";

  return (
    <main className="max-w-6xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-black uppercase mb-4">Chyba</h1>
      <p>{text}</p>
    </main>
  );
}