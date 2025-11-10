import React from "react";

const Header = ()=> {
    return (
        <div>
            <header className="m-8">
                <nav className="flex justify-between">
                    <h1 className="text-[#4CAF50] font-bold text-5xl ml-20">HealthyBites</h1>
                    <div className="flex flex-row items-center gap-5 mt-5 sm:justify-end sm:mt-0 sm:ps-5 mr-20">
                        <a href="#">Incici</a>
                        <a href="#">Sobre</a>
                        <a href="#">Contacte</a>
                    </div>
                </nav>
            </header>
        </div>
    )
}

export default Header;