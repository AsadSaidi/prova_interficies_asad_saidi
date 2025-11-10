import React from "react";
import { useState, useEffect } from "react";
import FoodCard from "./FoodCard";



const Content = ()=> {
    const [ receptes , setReceptes ] = useState<any[]>([])
    
        useEffect(() => {
        fetch('/receptes.json')
          .then(res => res.json())
          .then(data => setReceptes(data))
          .catch(err => console.error('Error cargando receptes:', err));
        }, []);

        console.log(receptes)


    return (
        <div className="flex flex-col justify-center items-center">
            <h1 className="text-4xl font-bold justify-center m-2">Receptes saludables</h1>
            <p className="mb-10 text-2xl">Descobreix receptes delicioses i nutritives per a un estil de vida saludable</p>
            <div className="grid grid-cols-3 gap-x-10 text center">
                {receptes.map(recepte => (
                    <div key={recepte.id}>
                        <FoodCard id={recepte.id} nom={recepte.nom} descripcio={recepte.descripcio} imgSrc={recepte.imatge}></FoodCard>
                    </div>
                ))} 
            </div>
                  
        </div>
    )
}

export default Content;
