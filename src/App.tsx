
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css';
import { Category } from './Components/Category';
import Home from './Components/Home';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

import { Result } from './Components/Result';
import { ContextProvider } from './Components/context';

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
