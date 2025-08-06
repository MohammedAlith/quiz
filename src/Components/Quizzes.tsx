import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { useForm } from 'react-hook-form';
import { Link } from "react-router-dom";
import { useAppContext } from './context';
import { useNavigate } from 'react-router-dom';




type QuizzesProp = {
  category: string;
  difficulty: string;
};

type QuizItem = {
  type: string
  question: string
  correct_answer: string,
  incorrect_answers: string[]
  option: string[]

}


export function Quizzes({ category, difficulty }: QuizzesProp) {
  const { increaseScore, startTimer,stopTimer,resetTimer,timeLeft,resetScore, resetCountTime, addTotalTime } = useAppContext();
  const [page, setPage] = useState(1);
  const [buttonMode, setButtonMode] = useState<'check' | 'next' | 'submit'>('check');
  const [options, setOptions] = useState<QuizItem[]>([]);
  const [refresh, setRefresh] = useState<boolean>(false);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [QuestionTime, setQuestionTime] = useState(20);
  const navigate = useNavigate();



  const { register, handleSubmit, formState, reset } = useForm();
  const { errors } = formState;
  const items = 1;

  const decodeHTML = (html: string) => {
    const txt = document.createElement("textarea");
    txt.innerHTML = html;
    return txt.value;
  };


  const fetchQuizzes = async () => {
    console.log('fetch is called')
    if (category === "0" && difficulty === "any") {
      const url = await fetch("https://opentdb.com/api.php?amount=10");
      const response = await url.json();
      return response;
    }
    else if (category !== "0" && difficulty === "any") {
      const url = await fetch(`https://opentdb.com/api.php?amount=10&category=${category}`);
      const response = await url.json();
      return response;

    }
    else if (category === "0" && difficulty !== "any") {
      const url = await fetch(`https://opentdb.com/api.php?amount=10&difficulty=${difficulty}`);
      const response = await url.json();
      return response;
    }
    const url = await fetch(`https://opentdb.com/api.php?amount=10&category=${category}&difficulty=${difficulty}`);
    const response = await url.json();
    return response;
  };

  const { isLoading, data, error, isError } = useQuery({
    queryKey: ["quizzes"],
    queryFn: fetchQuizzes,
     refetchOnWindowFocus: false
  });

  

  const getData = () => {
    if (data.results) {

      const option: QuizItem[] = [];

      data.results.forEach((quiz: QuizItem) => {
        const decodedCorrect = decodeHTML(quiz.correct_answer);
        const decodedIncorrects = quiz.incorrect_answers.map((answer) => {
          return decodeHTML(answer);
        });

        const allOptions = shuffleOptions([decodedCorrect, ...decodedIncorrects]);
        console.log('correct: ', decodedCorrect);
        console.log('Incorrect:', decodedIncorrects)

        option.push({
          type: decodeHTML(quiz.type),
          question: decodeHTML(quiz.question),
          correct_answer: decodedCorrect,
          incorrect_answers: decodedIncorrects,
          option: allOptions
        });
      });

      setOptions(option);
    }
  };


  useEffect(() => {
    if(data&&data.length!==0){
     
    getData()
    resetScore();
    resetCountTime();
    console.log('data:',data);
    }
   
  }, [data])


  const timerExpire = () => {
  if (!refresh) {
  setButtonMode(page === totalPage ? 'submit' : 'next');
    // alert('Time is up!');
  }
};
  useEffect(() => {
  if (timeLeft === 0) {
    timerExpire();
  }
}, [timeLeft]);



  const shuffleOptions = (option: string[]): string[] => {
    for (let i = 0; i < option.length; i++) {
      const j = Math.floor(Math.random() * (i + 1));
      [option[i], option[j]] = [option[j], option[i]];
    }
    return option;
  };


  const lastPage = page * items;
  console.log("lastPage: ", lastPage);
  const firstPage = (page-1) * items;
  console.log("firstPage: ", firstPage);
  const totalPage = options.length;

  const pages = options.slice(firstPage, lastPage);
  console.log(pages);
  let questionNumber = page;



  const onSubmit = (correctAnswer: string) => (data: any) => {
   const selectedOption = data.option;
    console.log('Selected:', selectedOption, 'Correct:', correctAnswer);
     setSelectedAnswer(selectedOption);
     stopTimer(); 

  const timeUsed = QuestionTime - timeLeft;
  addTotalTime(timeUsed);

    
  if (selectedOption === correctAnswer) {
      if (!refresh) {
        increaseScore();
        // alert('correct');
      }
     } 
    // else {
    //   alert('wrong');
    // }

    setRefresh(true);


    if (page === totalPage) {
      setButtonMode('submit');
    } else {
      setButtonMode('next');
    }
  };


  if (isLoading) {
    return <h1 className="text-white flex justify-center items-center text-5xl">Loading....</h1>;
  }

  if (isError) {
    return <h1>{error.message}</h1>;
  }

  const getOptionClass = (option: string, correctAnswer: string) => {
  if (!refresh) return "";

  if ( option === correctAnswer) {
    return "bg-green-300";  
  }
  if (option === selectedAnswer && option !== correctAnswer) {
    return "bg-red-300";  
  }
};


const handleNext = () => {
    setPage((prev) => prev + 1);
    setRefresh(false);
    setButtonMode('check');
    setQuestionTime(20)
    startTimer(20);
    resetTimer();
    reset();
  };

  



  return (
    <>
<div className="bg-white text-black w-fit m-auto p-5  border rounded-lg">
 
  {pages?.map((ques: QuizItem) => (
    <div key={ques.question} className="mb-6">
      <h2 className="text-lg font-semibold mb-2">
        {`${questionNumber}. ${ques.question}`}
      </h2>
     
      <div>
        
<form onSubmit={handleSubmit(onSubmit(ques.correct_answer))}>
          {ques.option.map((option: string) => (
            <li key={option} className={`mb-1 cursor-pointer list-none ${getOptionClass(option, ques.correct_answer)}`}>
              <input
                {...register('option', { required: ' Please fill option'  }) }
                type="radio" value={option} className="m-3" id="option" disabled={refresh||timeLeft===0} />
              {option}
            </li>
          ))}
          {errors.option && (
            <p className="text-red-500 text-sm">
              {typeof errors.option.message === 'string' ? errors.option.message : ''}
            </p>
          )}
          <div className="flex justify-center mt-2">
            {buttonMode === 'check' && (
              <button type="submit" className="bg-sky-500 rounded-full w-32 p-2">Check</button>
            )}

            {buttonMode === 'next' && (
              <button type="button" className="bg-sky-500 rounded-full w-32 p-2" onClick={handleNext}>Next</button>
            )}

            {buttonMode === 'submit' &&  (
              <Link to="/quizzes/result">
                <button type="button" className="bg-green-500 rounded-full w-32 p-2 ">Submit</button>
              </Link>
            )}
          </div>
        </form>
      </div>

    </div>
  ))}

  <div className=" text-2xl text-black  text-center  ">Page : {page}</div>


</div>
    </>
  );
}
