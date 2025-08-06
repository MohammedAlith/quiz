import { useQuery } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { Quizzes } from './Quizzes';
import { useState,useCallback } from 'react';
import { useAppContext } from './context';



const fetchCategory = async () => {
  
  const res = await fetch("https://opentdb.com/api_category.php");
  const data = await res.json();
  return data.trivia_categories;
};

export function Category() {
  const[disable,setDisable]=useState(false);
  const { isLoading, data, error, isError } = useQuery({
    queryKey: ['category'],
    queryFn: fetchCategory,
    
  });

  const { register, handleSubmit, getValues, formState } = useForm();
 

   const { score, timeLeft,startTimer } = useAppContext();

   const onSubmit = useCallback(() => {
  setDisable(true);
  startTimer(20);
  // alert("time");
}, [startTimer]);

 const submit= formState.isSubmitted;

 const selected=getValues();

 if (isLoading) {
  return <h1 className='text-white h-screen flex justify-center items-center text-5xl'>Loading...</h1>
 }
  if (isError){ 
    return <h1>{error.message}</h1>
}
  
function timeFormat(seconds: number): string {
  const minutes = Math.floor(seconds / 60);
  const secs = seconds % 60;
 return `${minutes < 10 ? '0' + minutes : minutes}:${secs < 10 ? '0' + secs : secs}`;

}
 
 
return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)} 
      noValidate 
      className=" flex  items-center flex-col p-5 ">
        
          <div className="flex gap-16 justify-center   w-full">
            <div className='bg-yellow-500 rounded-lg' >
              <label htmlFor="category"  className='ms-5 '>Category:</label>
              <select className="ms-2 rounded-e-lg" {...register('category')} disabled={disable} >
                <option value={0}>Any</option>
                {data?.map((category: any) => (
                  <option key={category.id} value={category.id}>{category.name}</option>
                ))}
              </select>
            </div>

            <div className='bg-yellow-500 flex gap-3 rounded-lg'>
              <label htmlFor="difficulty" className='ms-5'>Difficulty</label>
              <select className="ms-2 rounded-e-lg" {...register('difficulty')} disabled={disable}>
                <option value="any">Any</option>
                <option value="easy">Easy</option>
                <option value="medium">Medium</option>
                <option value="hard">Hard</option>
              </select>
            </div>
          </div>
           
           <div className='flex  justify-evenly w-full '>
          {submit&&
          <h1 className='text-white mt-5 p-2 text-2xl'>Score:{score}</h1>
          }
          {!submit &&
          <button className="bg-sky-500 text-center p-2 w-32  mt-5 rounded-full" type="submit">
            Go To Solve
          </button>
               }
        
         {submit && (
  <h1 className='text-white mt-5 p-2 text-2xl'>
    Time Left: {timeFormat(timeLeft)}
  </h1>
)}
          </div>
          
          {!timeLeft&&submit&&
          <h1 className='text-red-500 text-2xl m-3'>Time is up ! go to next </h1>}
         
      
      </form>
      {!submit&&
      <div className="mt-3 w-3/4 bg-white text-black p-4 m-auto h-88  rounded-lg">
    <h3 className="text-xl font-semibold">Instructions</h3>
   <ul className='text-black list-disc m-2  gap-3 text-lg ms-16'>
  <li>Select your category and difficulty, then click <strong>“Go To Solve”</strong> to begin the quiz.</li>
  <li>Each question has a specific time limit.</li>
  <li>Please complete each question within its allotted time.</li>
  <li>You cannot go back to a previous question once you move forward.</li>
  <li>After selecting an option, you will automatically proceed to the next question. If you don't select an option, a message will prompt you to choose one.</li>
  <li>Once an option is selected and checked, all options will be disabled.</li>
  <li>You must complete all questions to see your final score.</li>
  
</ul>
 
     <p className='text-center text-2xl'><strong>Good luck!</strong></p>
   
  </div>
}
      {submit && <Quizzes category={selected.category} difficulty={selected.difficulty} 
       />}
     
    </div>
    
  );
}
