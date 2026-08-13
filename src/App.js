import { useState,useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js'; 
import { Categories } from './categories';
import { Table } from './Table';
import { Searchbar } from './Searchbar';
import Navbar from './Navbar';

export function App() {
 const [selectedMovie, setSelectedMovie] = useState(null);
 const[movies,setMovies] =useState([])
 const [searchQuery, setSearchQuery] = useState('');

     useEffect(()=>{ 

        fetch("https://api.themoviedb.org/3/movie/popular?api_key=198c90666b11ca0b67ac2ab91d081e11&page=2")
        .then((res)=>res.json())
        .then((data)=>{
          setMovies(data.results);
        })  
        .catch((err)=>console.error("Data fetch karne mein error aaya:", err))
     },[])

        const filteredMovies = movies.filter((movie) => {
        const title = movie.title ? movie.title.toLowerCase() : '';
        const query = searchQuery.toLowerCase().trim();
        return title.startsWith(query);
      });

  return (
    <>
     <Navbar />
        <div className='row'>
          <div className='col-3 mt-4'>
           <Categories movies={movies}
           onSelectMovie={(movie) => setSelectedMovie(movie)}
            />
           </div>
           <div className='col-8 m-4'>
              <div  className='row'>
            <div className='col-8'>
              <Searchbar 
              length={filteredMovies.length} 
              setSearchQuery={setSearchQuery} />
            </div>
           </div> 
             <Table movies={filteredMovies} selectedMovie={selectedMovie} />
           </div>
        </div>
    </>
  );
}