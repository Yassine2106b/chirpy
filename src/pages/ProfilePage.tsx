import { useParams } from "react-router";
import { Feed } from "../components/Feed";
import { Header } from "../components/Header";
import { Layout } from "../components/Layout";
import { useAuth } from "../context/AuthContext";
import { usePosts } from "../hooks/usePosts";
import { useToggleLike } from "../hooks/useToggleLike";
import "./ProfilePage.css";

export function ProfilePage() {
  const { username } = useParams<{ username: string }>();
  const { user: me } = useAuth();
  const postsQuery = usePosts();
  const toggleLike = useToggleLike();

  if (!username) {
    return (
      <Layout header={<Header />}>
        <p className="profile-empty">Profil introuvable.</p>
      </Layout>
    );
  }

  if (postsQuery.isPending) {
    return <main className="app-state" aria-live="polite">Chargement du profil…</main>;
  }

  if (postsQuery.isError) {
    return (
      <main className="app-state" role="alert">
        <h1>Impossible de charger le profil</h1>
        <p>{postsQuery.error.message}</p>
      </main>
    );
  }

  const allPosts = postsQuery.data ?? [];
  const profilePosts = allPosts.filter((post) => post.author.username === username);
  const author = profilePosts[0]?.author;
  const postCount = profilePosts.length;
  const totalLikes = profilePosts.reduce((sum, post) => sum + post.likes, 0);

  return (
    <Layout header={<Header />}>
      <section className="profile" aria-label={`Profil de @${username}`}>
        <header className="profile__header">
          <h2 className="profile__display-name">{author?.displayName ?? `@${username}`}</h2>
          <p className="profile__username">@{username}</p>
          {author?.bio ? <p className="profile__bio">{author.bio}</p> : null}
          <dl className="profile__stats">
            <div>
              <dt>Publications</dt>
              <dd>{postCount}</dd>
            </div>
            <div>
              <dt>J'aime reçus</dt>
              <dd>{totalLikes}</dd>
            </div>
          </dl>
        </header>
        {toggleLike.isError && (
          <p role="alert" className="mutation-error">{toggleLike.error.message}</p>
        )}
        {postCount === 0 ? (
          <p className="profile-empty">Aucun post pour l'instant.</p>
        ) : (
          <Feed
            posts={profilePosts}
            currentUserId={me?.id ?? ""}
            onToggleLike={(postId) => toggleLike.mutate(postId)}
            onDelete={() => undefined}
          />
        )}
      </section>
    </Layout>
  );
}