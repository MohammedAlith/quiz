import { useRef, useState, useCallback } from 'react';

export function useTimer(initialDuration: number) {
  const [timeLeft, setTimeLeft] = useState(initialDuration);
  const [isRunning, setIsRunning] = useState(false);
  const interval = useRef<ReturnType<typeof setInterval> | null>(null);
  const [totalTime, setTotalTime] = useState(0);

  const stopTimer = useCallback(() => {
    if (interval.current) {
      clearInterval(interval.current);
      interval.current = null;
    }
    setIsRunning(false);
  }, []);

  const startTimer = useCallback((duration: number) => {
    stopTimer();
    setTimeLeft(duration);
    setIsRunning(true);
  

    interval.current = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(interval.current!);
          setIsRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  }, [stopTimer]);



  const resetTimer = useCallback(() => {
    stopTimer();
    setTimeLeft(initialDuration);
    setIsRunning(true);
    startTimer(initialDuration);
  }, [initialDuration, startTimer, stopTimer]);

  


const addTotalTime = (time: number) => {
  setTotalTime((prev) => prev + time);
};

const resetCountTime = () => {
  setTotalTime(0);
};


  return {
    timeLeft,
    isRunning,
    startTimer,
    stopTimer,
    resetTimer,
    totalTime,
    addTotalTime,
    resetCountTime
  };
}
