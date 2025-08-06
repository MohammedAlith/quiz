import React from 'react'
import { Link } from 'react-router-dom'


export default function Home  ()  {
  return (
    <div className=' bg-white p-10 flex flex-col gap-10 m-auto w-3/6 h-96 justify-center items-center rounded-lg'>
    <h1 className='text-4xl text-black'>Welcome to Quiz Explore hai I am  Mohammed Alith </h1>
     <Link to="/category"> <button className="bg-sky-500 rounded-full text-center p-2 w-48 text-2xl">Start Quiz</button></Link>
  </div>
)
}