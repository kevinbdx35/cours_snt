import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("a-propos", "routes/apropos.tsx"),
  route("badges", "routes/badges.tsx"),
  route("profil", "routes/profil.tsx"),
  route("revision", "routes/revision.tsx"),
  route("themes/internet", "routes/themes/internet.tsx"),
  route("themes/web", "routes/themes/web.tsx"),
  route("themes/reseaux-sociaux", "routes/themes/reseaux-sociaux.tsx"),
  route("themes/donnees-structurees", "routes/themes/donnees-structurees.tsx"),
  route("themes/localisation", "routes/themes/localisation.tsx"),
  route("themes/informatique-embarquee", "routes/themes/informatique-embarquee.tsx"),
  route("themes/photographie-numerique", "routes/themes/photographie-numerique.tsx"),
  route("themes/intelligence-artificielle", "routes/themes/intelligence-artificielle.tsx"),
  route("methodologie", "routes/methodologie.tsx"),
  route("glossaire", "routes/glossaire.tsx"),
  route("ressources", "routes/ressources.tsx"),
] satisfies RouteConfig;