import { BrowserRouter, Routes, Route } from 'react-router-dom';

import './App.css';
import Layout from './Components/Layout/Layout.jsx';
import Home from './Components/Pages/Home.jsx';
import About from './Components/Pages/About.jsx';
import Task from './Components/Pages/Task.jsx';
import Login from './Components/Login/Login.jsx';
import RegisterUser from './Components/Login/RegisterUser.jsx';
import Logout from './Components/Login/Logout.jsx';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Main layout */}
        <Route path="/" element={<Layout />}>
          {/* Child routes */}
          <Route index element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<RegisterUser />} />
          <Route path="/logout" element={<Logout />} />


          {/* In future i want to create Task Rout as authenticated rout user will logged on  than  visi there own task only  */}
          < Route path="task" element={<Task />} />
          {/*  */}
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
