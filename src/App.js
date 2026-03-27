import React from 'react';
import './App.css';
import Header from './components/Header.jsx';
import Catalog from './components/Catalog.jsx';
import Footer from './components/Footer.jsx';
import Main from './components/Main.jsx';

function App() {
  return (
  <div className="container">
    <Header />

    <div className="content">
      <Catalog />
      <Main />
    </div>

  <Footer />
  </div>
  );
}

export default App;
