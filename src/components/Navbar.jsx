import { useState } from "react";
import { useNavigate,Link } from "react-router-dom";
function Navbar()
{
    const [query,setQuery] = useState("");
    const navigate = useNavigate();
    function handleSearch(e)
    {
        e.preventDefault();
        if(query.trim())
        {
            navigate(`/search?q=${encodeURIComponent(query)}`);
            setQuery("");
        }
    }
    return(
        <nav className="navbar">
        <Link to="/" className="logo">
        🎬 Movie Finder
      </Link>

      <form onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Search movies..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />

        <button type="submit">Search</button>
      </form>
    </nav>
    )
}
export default Navbar;