"use client"

import MovieCard from "@/components/MovieCard"
import Navbar from "@/components/Navbar";

const sampleMovies = [
  {
    id: '1',
    title: 'Kalki 2898 AD',
    posterUrl: 'https://wikimedia.org',
    rating: '8.7/10',
    votes: '630.5K Votes',
    genres: ['Action', 'Sci-Fi', 'Thriller'],
    language: 'Telugu, Hindi',
    certificate: 'UA',
    isPromoted: true,
  },
  {
    id: '2',
    title: 'Stree 2',
    posterUrl: 'https://wikimedia.org',
    rating: '9.1/10',
    votes: '412.8K Votes',
    genres: ['Comedy', 'Horror'],
    language: 'Hindi',
    certificate: 'UA',
    isPromoted: true,
  },
  {
    id: '3',
    title: 'Pushpa 2: The Rule',
    posterUrl: 'https://upload.wikimedia.org/wikipedia/en/1/11/Pushpa_2-_The_Rule.jpg',
    rating: '8.5/10',
    votes: '520.1K Votes',
    genres: ['Action', 'Drama', 'Thriller'],
    language: 'Telugu, Hindi',
    certificate: 'UA',
  },
  {
    id: '4',
    title: 'Jawan',
    posterUrl: 'https://wikimedia.org',
    rating: '8.4/10',
    votes: '589.4K Votes',
    genres: ['Action', 'Thriller'],
    language: 'Hindi, Tamil',
    certificate: 'UA',
  },
  {
    id: '5',
    title: 'Animal',
    posterUrl: 'https://wikimedia.org',
    rating: '8.1/10',
    votes: '495.0K Votes',
    genres: ['Action', 'Crime', 'Drama'],
    language: 'Hindi, Telugu',
    certificate: 'A',
  },
  {
    id: '6',
    title: 'Dune: Part Two',
    posterUrl: 'https://upload.wikimedia.org/wikipedia/en/5/52/Dune_Part_Two_poster.jpeg',
    rating: '9.0/10',
    votes: '215.3K Votes',
    genres: ['Action', 'Adventure', 'Sci-Fi'],
    language: 'English, Hindi',
    certificate: 'UA',
  },
  {
    id: '7',
    title: 'Deadpool & Wolverine',
    posterUrl: 'https://wikimedia.org',
    rating: '8.8/10',
    votes: '310.7K Votes',
    genres: ['Action', 'Adventure', 'Comedy'],
    language: 'English, Hindi',
    certificate: 'A',
  },
  {
    id: '8',
    title: 'Oppenheimer',
    posterUrl: 'https://wikimedia.org',
    rating: '8.9/10',
    votes: '340.2K Votes',
    genres: ['Biography', 'Drama', 'History'],
    language: 'English, Hindi',
    certificate: 'UA',
  },
  {
    id: '9',
    title: 'Spider-Man: Across the Spider-Verse',
    posterUrl: 'https://wikimedia.org',
    rating: '9.3/10',
    votes: '275.9K Votes',
    genres: ['Animation', 'Action', 'Adventure'],
    language: 'English, Hindi',
    certificate: 'U',
  },
  {
    id: '10',
    title: 'K.G.F: Chapter 2',
    posterUrl: 'https://wikimedia.org',
    rating: '9.0/10',
    votes: '780.4K Votes',
    genres: ['Action', 'Drama'],
    language: 'Kannada, Hindi',
    certificate: 'UA',
  },
];


export default function page() {
  const handleMovieSelect = () => {
    console.log("Movie is clicked")
  }
  return (
    <div className="dark:text-white">
      <Navbar />
      <div className="flex gap-10 max-w-5xl mx-auto mt-20">
        {sampleMovies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} onSelect={handleMovieSelect} />
        ))}
      </div>
    </div>
  )
}
