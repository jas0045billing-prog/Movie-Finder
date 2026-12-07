import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Home()
{
    const [query, setQuery] = useState("");

    const navigate = useNavigate();
    function handleSearch(e){
        e.preventDefault();

        if(query.trim() !== "")
        {
            navigate(`/search?q=${encodeURIComponent(query)}`);
        }
    }
    return(
        <div className="home">
            <h1>Discover Your Favourite Movies</h1>

            <p>Search for movies and explore their details.</p>

        <form onSubmit = {handleSearch}>
            <input 
            type="text" 
            placeholder="Enter movie name......"
            value = {query}
            onChange={(e) => setQuery(e.target.value)}
            />
            <button type="submit"> Search Movies </button>
        </form>
        </div>
    );
}
export default Home;
