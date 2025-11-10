import React from "react";

interface FoodCardProps {
  id: string;
  nom: string
  descripcio: string;
  imgSrc: string;
}

const FoodCard = ({id, nom, descripcio, imgSrc} : FoodCardProps)=> {

    return (
        <>
            <div className="max-w-100 h-120 rounded-lg overflow-hidden bg-[#FFFFFF]">
                <img className="w-100 h-80" src={imgSrc} alt={nom}></img>
                <div className="px-6 py-4">
                    <div className="font-bold text-xl mb-2">{nom}</div>
                    <p className="text-gray-700 text-base">
                        {descripcio}
                    </p>
                </div>
            </div>
        </>
    )
}

export default FoodCard;
