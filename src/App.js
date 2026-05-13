import { BrowserRouter, Routes, Route }
from "react-router-dom";

import Login from './login';
import Register from './register';
import Welcome from './welcome';

function App(){

  return(

    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Login />} />

        <Route path="/register"
        element={<Register />} />

        <Route path="/welcome"
        element={<Welcome />} />

      </Routes>

    </BrowserRouter>

  );
}

export default App;