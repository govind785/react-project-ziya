import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';

import Main from './main'



function App() {
  return (
    <Router>
      <div>
       
        

        <Routes>
          <Route path="/" element={<Main />} />
   
        
        </Routes>
      </div>
    </Router>
  );
}

export default App;
