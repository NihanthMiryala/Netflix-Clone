import React, { useEffect, useRef, useState } from 'react'
import './TitleCards.css';
import Cards_data from '../../assets/cards/Cards_data.js'
import { Link } from 'react-router-dom';



const TitleCards = ({title, category}) => {
  const [apiData, setAPiData] = useState([]);
  const cardsRef = useRef();

  const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI2YTEzOGMwOTViODAwMjIwZWJkNzkzZDM1YTYyMjc5ZCIsIm5iZiI6MTc1NzQzOTI0MC44MzMsInN1YiI6IjY4YzA2NTA4ZDliZTBjZGYzNjk4ZDBiNiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.fVDqJ-EiFXHoil2fLPQ-2jnGxvDS6sb5sQOdFcnZLh0'
    }
  };

  

  const handleWheel = (event) => {
    event.preventDefault();
    cardsRef.current.scrollLeft += event.deltaY;
  }

  useEffect(() => {

    fetch(`https://api.themoviedb.org/3/movie/${category?category:'now_playing'}?language=en-US&page=1`, options)
      .then(res => res.json())
      .then(res => setAPiData(res.results))
      .catch(err => console.error(err));

    cardsRef.current.addEventListener('wheel', handleWheel);
  },[])
  
  return (
    <div className='title-cards'>
      <h2>{title?title:"Popular On Netflix"}</h2>
      <div className="card-list" ref={cardsRef}>
        {apiData.map((card, index) => {
          return <Link to={`/player/${card.id}`} className="card" key={index}>
            <img src={`https://image.tmdb.org/t/p/w500`+card.backdrop_path} alt='' />
            <p>{card.original_title}</p>
          </Link>
        })}
      </div>
    </div>
  )
}

export default TitleCards