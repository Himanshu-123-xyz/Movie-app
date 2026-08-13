import { useState,useEffect } from "react";

export function Table({movies,selectedMovie}){
         
       const displayList = selectedMovie ? [selectedMovie] : movies;

        const [currentPage, setCurrentPage] = useState(1);  
        const moviesPerPage = 5;


        useEffect(() => {
        setCurrentPage(1);
      }, [movies,selectedMovie]);
   
       const indexOfLastMovie = currentPage * moviesPerPage;
       const indexOfFirstMovie = indexOfLastMovie - moviesPerPage;
    
      const currentMovies = displayList.slice(indexOfFirstMovie, indexOfLastMovie);


       const totalPages = Math.ceil(displayList.length / moviesPerPage);

       
        const pageNumbers = [];
        for (let i = 1; i <= totalPages; i++) 
        {
            pageNumbers.push(i);
        } 
    
    return(
        <>
           <table className="table table-bordered">
            <thead>
                <tr>
                <th>ID</th>
                <th>Title</th>
                <th>Release Date</th>
                <th>popularity</th>
                </tr>
            </thead>
           <tbody>
                   {
                    currentMovies.map((movie)=><tr><td>{movie.id}</td><td>{movie.title}
                      </td><td>{movie.release_date}</td><td>{movie.popularity}</td></tr>)
                   }
           </tbody>
      </table>

      <nav aria-label="Page navigation example">
            <ul class="pagination">
               <li>
            <button className="page-link" onClick={() => setCurrentPage(currentPage - 1)}>
              Previous
            </button>
          </li>

            {pageNumbers.map((num) => (
            <li>
              <button className="page-link"  onClick={() => setCurrentPage(num)}>
                {num}
              </button>
            </li>
          ))}
                <li>
            <button className="page-link"  onClick={() => setCurrentPage(currentPage + 1)}>
              Next
            </button>
          </li>
            </ul>
      </nav>
        </>      
    )
}