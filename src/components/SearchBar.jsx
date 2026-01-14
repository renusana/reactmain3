// Search bar using useState form

import React, { useState } from "react";


const SearchBar = React.memo(({ onSearch }) => {
    const [value, setValue] = useState("");


    const submitHandler = e => {
        e.preventDefault();
        onSearch(value);
    };


    return (
        <form onSubmit={submitHandler}>
            <input
                type="text"
                placeholder="Enter city"
                value={value}
                onChange={e => setValue(e.target.value)}
                style={{ backgroundColor: "lightcyan" }}
            />{" "}
            <button style={{ backgroundColor: "green", color: "white" }}>Search</button>
        </form>
    );
});


export default SearchBar;