import {
    type RouteConfig,
    route,
    index
} from "@react-router/dev/routes";

export default [
  index("./Pages/App.tsx"),
  route("addgame", "./Pages/AddGame.tsx"),
  route("*", "./Pages/NotFound.tsx")
] satisfies RouteConfig;