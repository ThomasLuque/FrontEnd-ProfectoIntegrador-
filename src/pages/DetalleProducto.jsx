import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
function DetalleProducto() {
  const { id } = useParams();
  const [producto, setProducto] = useState(null);
  const [mensajes, setMensajes] = useState([]);
    const [inputValue,setInputValue]=useState(null)
  //const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducto = async () => {
      try {
        const response = await axios.get(
          `http://localhost:3000/api/producto/${id}`
        );
        setProducto(response.data);
        console.log(response);
      } catch (err) {
        console.log("error con producto", err);
      }
    };

    fetchProducto();
  }, [id]);

  useEffect(() => {
    const fetchMensajes = async () => {
      try {
        const response = await axios.get(
          `http://localhost:3000/api/producto/${id}/mensajes`
        );
        setMensajes(response.data);
      } catch {
        console.log("error con mensajes del producto");
      }
    };

    fetchMensajes();
  }, [id]);


  return (
    <>
      <div>{producto?.nombre}</div>
      <div>${producto?.precio}</div>
      <div>
        <div>
          Mensajes:
          {mensajes?.map((m, i) => (
            <div key={m.id}>
              *Mensaje {i + 1}:{m.texto}
            </div>
          ))}
        </div>
      </div>

      <div>
        <input className="border-black border-solid border-2 bg-gray-200" type="text" onChange={(e)=>setInputValue(e.target.value)}/>
        <button className="border-black border-solid border-2" >agregar mensaje</button>
      </div>
    </>
  );
}

export default DetalleProducto;
