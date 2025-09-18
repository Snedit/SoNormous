import React, { useState } from 'react'
import SectionWrapper from './SectionWrapper'
import { SCHEMES, WORKOUTS } from '../utils/swoldier';
import ConfButton from './ConfButton';
function Header(props){

  const {index, title, description} = props;

  return (
  <div className='flex flex-col gap-4'>
      <div className='flex items-center justify-center gap-2'>
        <p className='text-3xl sm:text-4xl md:text-5xl font-semibold text-slate-400'>{index}</p>
        <h4 className='text-xl sm:text-2xl md:text-3xl'>{title}</h4>
      </div>
        <p className='text-sm sm:text-base mx-auto'>{description }</p>
  </div>
  )
}

export default function Generator(props) {
  const [showModal, setShowModal]  = useState(false);
  const {muscles, setMuscles, poison, setPoison, goals, setGoals, updateWorkout} = props

  function toggleModal(){
    setShowModal(!showModal)
  }
  function updateMuscles(muscleGroup)
  {
    if(muscles.includes(muscleGroup))
    {
      setMuscles(muscles.filter(val=> val!=muscleGroup));
      return ;
    }
    if(muscles.length > 2){
      return;
    }
    if(poison !== 'individual' )
    {
      setMuscles([muscleGroup]);
      setShowModal(false)
      return;
    }

    

    setMuscles([...muscles, muscleGroup]);
    if(muscles.length === 2)
      setShowModal(false);
  }
  return (
    <>
    <SectionWrapper id={"generate"} header={"Generate your workout"} title={['It\'s', 'Huge', 'o\'Clock']}>
    <Header index={'01'} title={"Pick your position"} description={"Select the workout you wish to endure"}/>

    <div className='grid grid-cols-2 sm:grid-cols-4 gap-4'>

    {Object.keys(WORKOUTS).map((type, typeIndex)=>{
      
      return (
       <button
        onClick={() => {setPoison(type)
          setMuscles([])}
        }
        key={typeIndex}
        className={
          `bg-slate-950 py-3 
          border cursor-pointer rounded-lg duration-200 hover:border-blue-600
          ${type === poison ? 'border-blue-600' : 'border-blue-400'}`
                }
        >
          <p className='capitalize'>{type.replaceAll('_', ' ')}</p>
        </button>
        
          )
        })}
        </div>
    <Header index={'02'} title={"Lock On Targets"} description={"Select the muscles judged for annihilation"}/>

    <div className='bg-slate-950 p-3 border border-solid border-blue-400 rounded-lg flex flex-col '>

        <button onClick={toggleModal} className='relative p3 flex items-center justify-center'>
          <p className='capitalize'>{muscles.length == 0?'Select Muscle Groups': muscles.join(' ')}</p>
          <i className='fa-solid  fa-caret-down absolute right-3 top-1/2 -translate-y-1/2 '></i>
        </button>
          {showModal==true && (
            <div className='flex flex-col px-3 pb-3'>
                {(poison === 'individual'? WORKOUTS[poison] : Object.keys(WORKOUTS[poison]) ).map((muscleGroup, muscleGroupIndex)=>{
                    return(
                      <button 
                      onClick={()=>updateMuscles(muscleGroup)}
                      className={` cursor-pointer 
                      hover:text-blue-400 duration-200 ${muscles.includes(muscleGroup)? 'text-blue-400' : ''}`} key={muscleGroupIndex}>
                          <p className='uppercase '>{muscleGroup.replaceAll("_", " ")}</p>
                      </button>
                    )
                })}
            </div>)}
        </div>

        <Header index={'03'} title={"Become Juggernaut"} description={"Select your ultimate objective."}/>

    <div className='grid grid-cols-1  sm:grid-cols-3  gap-4'>

    {Object.keys(SCHEMES).map((scheme, schemeIndex)=>{
      
      return (
        <button
        onClick={() => setGoals(scheme)}
        key={schemeIndex}
        className={
          
          `bg-slate-950 py-3 cursor-pointer rounded-lg duration-200 
          border hover:border-blue-600
          ${scheme === goals ? 'border-blue-600' : 'border-blue-400'}`
                }
        >
          <p className='capitalize'>{scheme.replaceAll('_', ' ')}</p>
        </button>
          )
        })}
        </div>

      </SectionWrapper>
      <ConfButton text={"Formulate"} func={updateWorkout}></ConfButton>
    </>
  )
}
