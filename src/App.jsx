import Hero from './components/Hero'
import Generator from './components/Generator'
import Workout from './components/Workout'
import {  useState } from 'react'
import { generateWorkout } from './utils/functions'

function App() {
  
  const [workout, setWorkout] = useState(null);
  const [poison, setPoison] = useState('individual');
  const [muscles, setMuscles] = useState([]);
  const [goals, setGoals] = useState("strength_power");
  
  function updateWorkout(){
    if (muscles.length<1)
      return;

    let newWorkout = generateWorkout({poison, muscles, goals});
    console.log("workout requested: ");
    console.table({poison, muscles, goals })
    
    setWorkout(newWorkout);
    console.log(newWorkout);
    window.location.href="#workouts"

  }
  return (
    <main className='min-h-screen flex flex-col bg-gradient-to-r from-slate-800 to bg-slate-900 text-white text-sm sm:text-base'>
      <Hero></Hero>
    <Generator 
    poison={poison}
    setPoison={setPoison}
    muscles={muscles}
    setMuscles ={setMuscles}
    goals={goals}
    setGoals={setGoals}
    updateWorkout = {updateWorkout}
     ></Generator>
    {workout && (<Workout workout={workout}/>)}
    </main>
  )
}

export default App
