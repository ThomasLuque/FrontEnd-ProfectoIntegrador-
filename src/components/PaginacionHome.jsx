import { useNavigate } from "react-router-dom"
export default function PaginacionHome({totalProductos,productosXPagina,setPaginaActual,paginaActual}) {
    let paginas=[]
    for (let i = 1; i <=Math.ceil(totalProductos/productosXPagina); i++) {
        paginas.push(i)
        
    }
  const navigate=useNavigate()

  return (
    <>
    {totalProductos<=productosXPagina?
    <div></div>
    :
    <div className=" flex justify-center">{paginas.map((pagina, index)=>{
        
        return <button onClick={()=>{setPaginaActual(pagina),navigate('/')}}
         className= {pagina==paginaActual?
            'bg-green-700 text-white h-7 w-7 m-2.5 rounded-sm  text-c border-1.5 hover:cursor-pointer hover:border-green-400 hover:scale-110':
            'h-7 w-7 m-2.5 rounded-sm  text-c border-1 hover:cursor-pointer hover:border-green-400 hover:scale-110'} key={index}>
            {pagina}
            </button>
    })}
    </div>

    }
    </>
  )
}
