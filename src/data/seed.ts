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

export const users: User[] = [alice, bob, claire];

export const posts: Post[] = [
  {
    id: "p-1",
    author: alice,
    content: "Premier post sur Chirpy !",
    createdAt: "2026-12-14T08:30:00Z",
    likes: 42,
    comments: 3,
  },
  {
    id: "p-2",
    author: bob,
    content: "JSX, c'est juste du JavaScript.",
    createdAt: "2026-12-14T09:10:00Z",
    likes: 7,
    comments: 0,
  },
  {
    id: "p-3",
    author: claire,
    content: "Un bon typage TypeScript documente déjà l'intention d'un composant.",
    createdAt: "2026-12-14T11:45:00Z",
    likes: 18,
    comments: 2,
  },
  {
    id: "p-4",
    author: alice,
    content: "N'oubliez pas la prop key sur chaque élément retourné par .map() !",
    createdAt: "2026-12-14T14:20:00Z",
    likes: 25,
    comments: 4,
  },
  {
    id: "p-5",
    author: bob,
    content: "Pause espresso avant d'attaquer la mise en page CSS Grid.",
    createdAt: "2026-12-14T15:50:00Z",
    likes: 11,
    comments: 1,
  },
];
