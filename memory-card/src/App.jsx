import { useState, useEffect } from 'react'
import Header from './components/header'
import Card from './components/Card'
import './App.css'

function App() {
  
  const [pokemans, setPokemans] = useState([{Poke:"pikachu", id: 1},{Poke:"Bulbasaur", id: 2},{Poke:"Ivysaur", id: 3} ,{Poke:"Charmander", id: 4} ,{Poke:"Raichu", id: 5},{Poke:"Vulpix", id: 6},{Poke:"Squirtle", id: 7} ,{Poke:"Electabuzz", id: 8} ,{Poke:"Luxray", id: 9}  , {Poke:"Arcanine", id: 10},{Poke:"Psyduck", id: 11} ,{Poke:"Gyarados", id: 12}]);
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);
  const [tracker, setTracker] = useState([]); ///Stores ids
  ///sshuffle cards
  function shuffleCards(cards){
    const cardList = [...cards];
    for (let i = cardList.length-1; i>0; i--){
      let j = Math.floor(Math.random() * (i + 1));
      [cardList[i], cardList[j]] = [cardList[j], cardList[i]];
    }
    return cardList
  }
  ///HandleClick
  function handle(id){
    if(tracker.includes(id)){
      if(score > best){
        setBest(score);
      }
      setTracker([]);
      setScore(0);
    }
    else{
      setTracker([...tracker, id]);
      setScore(score + 1);
    }
    ///sshuffle cards
    setPokemans(shuffleCards(pokemans));
  }
  

  return (
    <>
      <Header score={score} best={best}/>
      <div className='content'>
        {pokemans.map(pokeman =>(
          <Card 
          key={pokeman.id} 
          name = {pokeman.Poke} 
          handleClick={() => handle(pokeman.id)}/>
        ))}
      </div>
    </>
  )
}

export default App
