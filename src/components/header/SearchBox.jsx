import React from "react";
import { FaSearch } from "react-icons/fa";
import { useState, useEffect } from "react";
import { Link, useNavigate,useLocation } from "react-router-dom";
function SearchBox() {
  const [searchTerm, setSearchTerm] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const navigate = useNavigate();
  const location = useLocation();
  const handleSubmit = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/search?query=${encodeURIComponent(searchTerm.trim())}`);
    }
    setSuggestions([]);
  };


  useEffect(() => {
    const fetchSuggestions = async () => {
      if(!searchTerm.trim()) {
        setSuggestions([])
        return;
      }
      try {
        const res = await fetch(
          `https://dummyjson.com/products/search?q=${searchTerm.trim()}`,
        );
        const data = await res.json();
        setSuggestions(data.products.slice(0, 5) || []);
      } catch (error) {
        console.log("search results error" + error);
        setSuggestions([]);
      }
    };
    const deBounce = setTimeout(() => {
      fetchSuggestions();
    }, 300);

    return ()=> clearTimeout(deBounce);

  }, [searchTerm]);

  useEffect(() => {
   setSuggestions([]);
  },[location])
  
  console.log(suggestions);
  console.log(searchTerm);

  return (
    <div className="search_container">
      <form onSubmit={handleSubmit} className="search_box">
        <input
          type="text"
          name="search"
          id="search"
          placeholder="Search For Products"
          onChange={(e) => setSearchTerm(e.target.value)}
          autoComplete="off"
        />
        <button type="submit">
          <FaSearch />
        </button>
      </form>
      {suggestions.length === 0 ? <div> </div> :(
        <ul className="suggestions">
         {suggestions.map((item)=>{
           return <Link to={`/products/${item.id}`} key={item.id}>
            <li ><img src={item.images[0]} /> <span>{item.title}</span></li>
           </Link>
         })
        }
        </ul>
      )}
    </div>
  );
}

export default SearchBox;
