import React from 'react';
import CabezeraAdmin from '../components/CabezeraAdmin';
import { Outlet } from 'react-router-dom';
export default function CabezeraPanelAdmin() {
  return (
    <>
    <CabezeraAdmin></CabezeraAdmin>
    <Outlet></Outlet>
    </>
  )
}