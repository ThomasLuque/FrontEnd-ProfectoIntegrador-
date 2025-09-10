import * as React from "react";
import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import { TextField, InputAdornment } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";

function BarraFiltros() {
  const seleccionFiltros = [
    "Nuevos ingresos",
    "Más vendidos",
    " Mejor valorados",
    "Ofertas",
    "Envío gratis",
  ];
  //estado para que se activen o se desactiven los filtros, en este caso solo para el color nota:se inicia en un array por que ahi se van almacenar todos los botones seleccionados
  const [filtros, setFiltros] = React.useState([]);

  const handleChange = (event, newFiltros) => {
    setFiltros(newFiltros);
  };
  //estado para
  const [categorias, setCategorias] = React.useState("");

  const handleChange2 = (event) => {
    setCategorias(event.target.value);
  };
  return (
    <Box
      sx={{
        display: "flex",
        flexWrap: "wrap",
        "& > :not(style)": {
          m: 1,
          width: "100%",
        },
      }}
    >
      <div>

      <Paper
        elevation={3}
        sx={{
          p: 2,
          display: { xs: "block", md: "flex", justifyContent: "space-between" },
        }}
      >
        <ToggleButtonGroup
          value={filtros}
          onChange={handleChange}
          aria-label="filtros"
          sx={{ margin: 2 }}
        >
          {seleccionFiltros.map((filtro) => (
            <ToggleButton
              key={filtro}
              value={filtro}
              sx={{
                borderRadius: 2,
                color: "#000",
                "&.Mui-selected": {
                  /*&  representa el propio componente (en este caso, el botón).   
                  .Mui-selected  es una clase que Material UI le pone automáticamente al ToggleButton cuando está seleccionado (activo).*/
                  color: "#fff",
                  backgroundColor: "#66bb6a",
                  borderColor: "#66bb6a",
                },
                "&.Mui-selected:hover": {
                  backgroundColor: "#5aae5e",
                },
              }}
            >
              {filtro}
            </ToggleButton>
          ))}
        </ToggleButtonGroup>
        <Box>
          <FormControl sx={{ m: 1, minWidth: 120 }} size="small">
            <InputLabel id="demo-select-small-label">Categoria</InputLabel>
            <Select
              sx={{ display: "flex", flexWrap: "nowrap" }}
              value={categorias}
              label="Categoria"
              onChange={handleChange2}
            >
              <MenuItem value={"Accesorios"}>Accesorios</MenuItem>
              <MenuItem value={"Decoraciones "}>Decoracion</MenuItem>
              <MenuItem value={"iluminacion"}>Iluminacion</MenuItem>
            </Select>
          </FormControl>
          <TextField
            placeholder="Buscar..."
            variant="outlined"
            size="small"
            onChange={handleChange}
            sx={{ width: 300, paddingTop: 1 }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon color="action" />
                </InputAdornment>
              ),
            }}
          />
        </Box>
      </Paper>
      </div>
    </Box>
  );
}

export default BarraFiltros;
