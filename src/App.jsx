import React from 'react';
import { Route, RouterProvider } from 'react-router';
import { createBrowserRouter, createRoutesFromElements } from 'react-router';
import Register from './components/Register';
import Login from './components/Login';
import app from './firebsase.config';
import { ToastContainer } from 'react-toastify';
import Home from './components/Home';
import LayoutOne from './Layput/LayoutOne';

const App = () => {
const myRpute=createBrowserRouter(createRoutesFromElements(
<Route path='/' element={<LayoutOne/>}>
<Route index element={<Home/>}/>
</Route>
  ))
  return (
    <div>
      <ToastContainer />
      <RouterProvider router={myRpute}/>
    </div>
  );
};

export default App;