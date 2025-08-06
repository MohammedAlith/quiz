import { useState} from "react";
import{createContext, useContext,ReactNode} from 'react';
import { useTimer } from './useTimer';


type ContextType={
  score:number;
  increaseScore:()=>void;
  resetScore:()=>void;
  timeLeft: number;
  isRunning: boolean;
  startTimer: (duration: number) => void;
  stopTimer: () => void;
  resetTimer: () => void;
  totalTime: number,
  addTotalTime: (time: number) => void;
  resetCountTime: () => void;
}

const Context=createContext<ContextType>({
  score:0,
  increaseScore:()=>{},
  resetScore:()=>{},
  timeLeft: 0,
  isRunning: false,
  startTimer: () => {},
  stopTimer: () => {},
  resetTimer: () => {},
  totalTime:0,
  addTotalTime: ()=>{},
  resetCountTime: () =>{}
  },
)
export const useAppContext =()=>{
 const context=useContext(Context);
 return context;
}

export const ContextProvider=({children}:{children:ReactNode})=>{
const [score,setScore]=useState(0);

const increaseScore=()=>{
  setScore((prev)=>prev+1);
  
}

const resetScore=()=>{
  setScore(0);
}


const {
    timeLeft,
    isRunning,
    startTimer,
    stopTimer,
    resetTimer,
    totalTime,
    addTotalTime,
    resetCountTime
  } = useTimer(20); 
return(
  <Context.Provider value={{score,increaseScore, resetScore,timeLeft,isRunning,startTimer,stopTimer,resetTimer,totalTime,addTotalTime,resetCountTime}}>
  {children}
  </Context.Provider>
)
}
