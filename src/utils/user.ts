import type { User } from "../types";

export function toAppUser(user: {
  id: string;
  username: string;
  displayName: string;
  bio: string;
}): User {
  return {
    id: user.id,
    username: user.username,
    displayName: user.displayName,
    bio: user.bio,
    avatarUrl: "",
  };
}