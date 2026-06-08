function Dashboard() {

  const trendingMovies = [
    {
      title: "Avengers: Endgame",
      image:
        "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=600"
    },
    {
      title: "Batman",
      image:
        "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=600"
    },
    {
      title: "Interstellar",
      image:
        "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=600"
    },
    {
      title: "Inception",
      image:
        "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=600"
    }
  ];

  const recommendedMovies = [
    {
      title: "Spider-Man",
      image:
        "https://images.unsplash.com/photo-1513106580091-1d82408b8cd6?w=600"
    },
    {
      title: "The Dark Knight",
      image:
        "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=600"
    },
    {
      title: "Joker",
      image:
        "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=600"
    },
    {
      title: "Top Gun: Maverick",
      image:
        "https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=600"
    }
  ];

  return (
    <div className="dashboard">

      <div className="hero">
        <h1>🎬 Movie Dashboard</h1>

        <p>
          Discover trending movies, explore recommendations and
          search titles using React Hooks and API integration.
        </p>
      </div>

      <div className="stats">

        <div className="stat-card">
          <h2>10K+</h2>
          <p>Movies Available</p>
        </div>

        <div className="stat-card">
          <h2>React</h2>
          <p>Hooks Based</p>
        </div>

        <div className="stat-card">
          <h2>Live</h2>
          <p>Search Ready</p>
        </div>

      </div>

      <h2 className="section-title">
        🔥 Trending Movies
      </h2>

      <div className="featured-grid">

        {trendingMovies.map((movie, index) => (
          <div className="featured-card" key={index}>
            <img src={movie.image} alt={movie.title} />

            <div className="overlay">
              <h3>{movie.title}</h3>
            </div>

          </div>
        ))}

      </div>

      <h2 className="section-title">
        ⭐ Recommended Movies
      </h2>

      <div className="featured-grid">

        {recommendedMovies.map((movie, index) => (
          <div className="featured-card" key={index}>
            <img src={movie.image} alt={movie.title} />

            <div className="overlay">
              <h3>{movie.title}</h3>
            </div>

          </div>
        ))}

      </div>

    </div>
  );
}

export default Dashboard;