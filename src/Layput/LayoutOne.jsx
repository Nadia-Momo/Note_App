import React from 'react';
import { TbLayoutNavbar } from 'react-icons/tb';
import Navbar from '../components/Navbar';
import { Outlet } from 'react-router';

const LayoutOne = () => {
    return (
        <>
       <Navbar/>
       <Outlet/>
        </>
    );
};

export default LayoutOne;

