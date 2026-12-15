import type { Post, User } from "../types";

const alice: User = {
  id: "u-1",
  username: "alice",
  displayName: "Alice Martin",
  avatarUrl: "",
  bio: "Dev front-end.",
};

const bob: User = {
  id: "u-2",
  username: "bob",
  displayName: "Bob Diallo",
  avatarUrl: "",
  bio: "Data engineer, café serré.",
};

const claire: User = {
  id: "u-3",
  username: "claire",
  displayName: "Claire Moreau",
  avatarUrl: "",
  bio: "Design systems & accessibilité.",
};

const david: User = {
  id: "u-4",
  username: "david",
  displayName: "David Nguyen",
  avatarUrl: "",
  bio: "TypeScript & architecture React.",
};

export const currentUser: User = alice;

export const users: User[] = [alice, bob, claire, david];

export const posts: Post[] = [
  {
    id: "p-1",
    kind: "text",
    author: alice,
    content: "Premier post sur Chirpy !",
    createdAt: "2026-12-15T14:30:00Z",
    likes: 42,
    comments: 3,
    likedByMe: false,
  },
  {
    id: "p-2",
    kind: "image",
    author: claire,
    content: "Voici notre découpage en composants pour la page d'accueil de Chirpy.",
    imageUrl: "/chirpy-setup.svg",
    imageAlt: "Schéma JSX du layout en trois zones de Chirpy",
    createdAt: "2026-12-15T12:10:00Z",
    likes: 31,
    comments: 5,
    likedByMe: true,
  },
  {
    id: "p-3",
    kind: "text",
    author: bob,
    content: "JSX, c'est juste du JavaScript.",
    createdAt: "2026-12-15T09:10:00Z",
    likes: 7,
    comments: 0,
    likedByMe: false,
  },
  {
    id: "p-4",
    kind: "text",
    author: alice,
    content: "N'oubliez pas la prop key sur chaque élément retourné par .map() !",
    createdAt: "2026-12-14T16:20:00Z",
    likes: 25,
    comments: 4,
    likedByMe: true,
  },
  {
    id: "p-5",
    kind: "text",
    author: david,
    content: "Un bon typage TypeScript avec union discriminée évite bien des surprises.",
    createdAt: "2026-12-12T10:00:00Z",
    likes: 18,
    comments: 2,
    likedByMe: false,
  },
];
