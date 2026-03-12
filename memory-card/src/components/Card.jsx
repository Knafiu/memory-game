import {useState, useEffect} from 'react';
export default function Card({name, handleClick}){
    const [image, setImage] = useState("");
    useEffect(()=>{
        async function load(){
            const res = await fetch ("https://pokeapi.co/api/v2/pokemon/" + name);
            const data = await res.json();
            setImage(data.sprites.other["official-artwork"].front_default);
        }
        load();
    },[name])
    
    return(
        <>
            <div onClick={handleClick} className="person">
                <img src={image} alt={name}/>
                <p>{name}</p>
            </div>
        </>
    )
}