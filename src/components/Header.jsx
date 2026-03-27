import React from 'react';
function Header() {
    return (
        <header>
            <a href="/" className="logo" style={{
                fontSize: "50px",
                color: "white",


            }}>

                <span>Еда</span>
                <img id="header-logo" src="/images/logo.svg" alt="logo"/>
            </a>
            <div className='right'>
                <div className='search'>
                    <span id='iconOfSearch'><img src="/images/search.svg" alt="User"/></span>
                    <input placeholder="Поиск"style={{width: "100%",}}/>
                </div>
                <div className='search'>
                    <span id='iconOfSearch'><img src="/images/geo.svg" alt="User"/></span>
                    <input placeholder='Указать адрес'style={{width: "100%",}}/>
                </div>
                <button id='btn'><img src="/images/korzina.svg" alt="Cart"/></button>
                <button id='btn'><img src="/images/favorites.svg" alt="Favorite"/></button>
                <button id='btn'><img src="/images/profile.svg" alt="User"/></button>
                
                
            </div>
            
        </header>
    );
}
export default Header;