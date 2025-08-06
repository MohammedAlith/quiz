import { useAppContext } from './context';
import { Link } from 'react-router-dom';

export function Result() {
  const { score, totalTime } = useAppContext();

  console.log(score);

  if (totalTime === 0) {
    return (
      <div className="bg-white text-black w-fit m-auto p-10 rounded-lg">
        <h1 className='text-3xl mb-4'>This Action can't be progress</h1>
        <h3 className="text-2xl mb-4">You must complete all questions in the Quiz to see the result.</h3>
        <p className="mb-4">Please go back and select a category first.</p>
        <Link to="/category" className="text-blue-500 text-2xl underline"> 
          Go to Category
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-white text-black w-fit m-auto p-10 rounded-lg">
      <h1 className="text-3xl mb-4">Quiz is Successfully Completed!</h1>
      <div className='flex justify-around'>
        <h2 className="text-xl mb-2">Your Score : {score}</h2>
        <h2 className="text-xl mb-2">Time Consumed : {totalTime} seconds</h2>
      </div>
    </div>
  );
}
