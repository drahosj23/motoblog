import { index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.jsx"),
  route("o-blogu", "routes/about.jsx"),
  route("clanek/:id", "routes/post.jsx"),
];