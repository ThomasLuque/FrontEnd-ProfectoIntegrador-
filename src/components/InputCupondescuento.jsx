import { Paper } from "@mui/material";
import axios from "axios";
import { useEffect, useState } from "react";
import useAuth from "../hooks/useAuth";
function InputCunponDescuento() {
    const {cupon,setCupon}=useAuth()
    const [inputValue, setInputValue] = useState(null);
    const [codigoCupon, setCodigoCupon] = useState(null);
    const [mensaje, setMensaje] = useState(null);
    //const [cuponDescuento, setCuponDescuento] = useState(null);
    const [error,setError]=useState(null)
  useEffect(() => {
    const fetchCuponDescuento = async () => {
       if (!codigoCupon) return;
        try {
        const response = await axios.get(
          `http://localhost:3000/api/cuponDescuento/validar/${codigoCupon}`
        );
        console.log(response.data);
        setCupon(response.data)
        //setCuponDescuento(response.data);
        setMensaje(`Cupon de descuento activado`)
        setError(null)
      } catch (err) {
        setError("Error al buscar cupon");

        console.error("Error al cargar las categorías:", err);
      }
    };

    fetchCuponDescuento();
  }, [codigoCupon]);

 function borrarInput(){
  document.getElementById('inputCupon').value=''
 }

  return <>
    <div className="flex justify-center">
    <Paper sx={{padding:2, display:"inline", justifyItems:"center"}}>
    <input className="p-1 rounded-2xl border-solid border-black border-1 mb-1.5" id="inputCupon" onKeyDown={(e)=>{ if(e.key=='Enter'){setCodigoCupon(inputValue)}}}  placeholder="Cupon de descuento" type="text"  onChange={(e)=>{setInputValue(e.target.value)}}/>
    <div className="flex">
      <button className=" p-1 ml-2.5 text-red-700 rounded-2xl border-solid border-red-700 border-2 hover:cursor-pointer justify-end"  onClick={()=>{setCupon(null),borrarInput(),setError(null)}}>Quitar Cupon</button>
    <button className=" p-1 ml-2.5 text-green-700 rounded-2xl border-solid border-green-700 border-2 hover:cursor-pointer" onClick={()=>{setCodigoCupon(inputValue)}}>Aplicar cupon</button>
    </div>
    <p>
        {
            error? 
            error
            :
            cupon?
            <div>
                {mensaje}   
                <div>Cupon aplicado: {cupon.nombreCupon}</div> 
                <div>Descuento: -{cupon.porcentajeDescuento}%</div>

            </div>
                :
              null
        }
    </p>
    </Paper>
    </div>


  </>;
}

export default InputCunponDescuento;
