import React, { useState } from "react";

function Search({onSearch, initialCity}) {
    const [input, setInput] = useState(initialCity || "");

    const handleSubmit = (e) => {
        e.preventDefault();
        if(!input.trim()) return;
        onSearch(input.trim());
    };

    return (
        <form className="search" onSubmit={handleSubmit}>
            <input
            type="text"
            placeholder="Enter City"
            value={input}
            onChange={(e) => setInput(e.target.value)} />
            <button type="submit">Search</button>
        </form>
    );
}
export default Search;