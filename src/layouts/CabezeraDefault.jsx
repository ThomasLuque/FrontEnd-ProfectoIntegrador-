import React from 'react';
import Cabezera from '../components/Cabezera'
import Footer from '../components/Footer'
import Nawi from '../components/Nawi';
import { Outlet } from 'react-router-dom';
export default function CabezeraDefault() {
  return (
    <>
    <Cabezera></Cabezera>
    <Outlet ></Outlet>
    <Nawi></Nawi>
    <Footer></Footer>
    </>
  )
}