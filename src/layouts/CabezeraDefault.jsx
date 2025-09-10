import React from 'react';
import Cabezera from '../components/Cabezera'
import { Outlet } from 'react-router-dom';
export default function CabezeraDefault() {
  return (
    <>
    <Cabezera></Cabezera>
    <Outlet></Outlet>
    </>
  )
}