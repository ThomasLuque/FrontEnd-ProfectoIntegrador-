import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import { Link } from "react-router-dom";
function BloqueHero() {
  return (
    <>
      <div className="grid grid-cols-1 p-10 m-0 from-green-700 to-green-200 bg-gradient-to-b md:grid-cols-1 md:bg-gradient-to-b lg:grid-cols-2 lg:bg-gradient-to-r">
        <div className="text-white flex flex-col justify-center ">
          <Typography fontSize={30}>
            Transformamos residuos en productos
          </Typography>
          <br />
          <Typography>
            Descubrí una tienda ecológica donde cada compra ayuda a reducir el
            impacto ambiental. Diseños únicos, sustentables y hechos con
            materiales reciclados.
          </Typography>
          <br />
          <div className="flex justify-center">
            <Button
              sx={{
                color: "white",
                borderColor: "white",
                borderRadius: 5,
                fontSize: 20,
              }}
              variant="outlined"
              size="large"
              
            >
              <Link to='/quienesSomos'>
                Conocé más sobre nosotros
              </Link>
            </Button>
          </div>
          <br />
          <br />
          <div className="flex">
            <Typography>
              Envíos a todo el país · Producción local · 100% reciclado
            </Typography>
          </div>
        </div>
        <div className="flex items-center justify-center">
          <img
            className="md:h-80 lg:h-auto"
            src="https://resizer.iproimg.com/unsafe/1280x/filters:format(webp)/https://assets.iprofesional.com/assets/jpg/2021/05/517074.jpg"
            alt=""
          />
        </div>
      </div>
    </>
  );
}

export default BloqueHero;
