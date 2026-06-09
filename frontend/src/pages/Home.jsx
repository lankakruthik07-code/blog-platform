import { Link } from "react-router-dom";

function Home() {
  return (
    <div>
      <h1>Blog Platform</h1>

      <Link to="/register">
        <button>Register</button>
      </Link>

      <br /><br />

      <Link to="/login">
        <button>Login</button>
      </Link>
    </div>
  );
}

export default Home;