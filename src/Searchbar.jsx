export function Searchbar({ length, setSearchQuery }){
    return(
        <>
           <p>{length} movies present in database</p>
            <div className="input-group input-group-sm mb-3">
             <button className="btn btn-primary" type="search">Search</button>
            <input 
            type="text"                                                 
            className="form-control"
            placeholder="SEARCH MOVIES....."
            onChange={(e) => setSearchQuery(e.target.value)}
            />
            </div>
        </>
                
    )
}