
export function Categories({movies, onSelectMovie}){
    return(
    <ul className="list-group">
        <li className="list-group-item"><h4>List of movies</h4></li>
        {movies.map((movie)=>(
            <li className="list-group-item" onClick={() => onSelectMovie(movie)}>{movie.title}</li>
     ))}
   </ul>    
    )
}