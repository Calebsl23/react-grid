export default function Header({ totalPosts, totalLikes, totalDislikes }) {
  return (
    <header className="header">
      <div className="headerText">
        <h1>GridBlog</h1>
        <p>A simple React blog demo with posts, images, and likes.</p>
      </div>

      <div className="stats">
        <div className="stat">
          <span className="statNumber">{totalPosts}</span>
          <span className="statLabel">Posts</span>
        </div>

        <div className="stat">
          <span className="statNumber">{totalLikes}</span>
          <span className="statLabel">Likes</span>
        </div>

        <div className="stat">
          <span className="statNumber">{totalDislikes}</span>
          <span className="statLabel">Dislikes</span>
        </div>
      </div>
    </header>
  );
}