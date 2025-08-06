import React from 'react';

import './App.css';
import { BrowserRouter,Routes,Route} from 'react-router-dom';
import Home from './Components/Home';
import { Category } from './Components/Category';
import {Quizzes} from './Components/Quizzes';

import { QueryClientProvider, QueryClient } from '@tanstack/react-query';

import {Result} from './Components/Result';
import{ContextProvider} from './Components/context'

function App() {
   const client=new QueryClient();

  return (
    <div className="App h-screen flex justify-center items-center bg-black  ">
      <QueryClientProvider client={client}> 
        <ContextProvider>
     <BrowserRouter>
     
    <Routes>
     <Route path='/' element={<Home/>}/>
    <Route path='/category' element={<Category/>}/>
     
    <Route path='/quizzes/result'   element={<Result/>}/>
   
 
    </Routes>
    

      
    </BrowserRouter>
    </ContextProvider>
       </QueryClientProvider>

    </div>
  );
}

export default App;
