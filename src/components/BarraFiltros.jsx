import * as React from "react";
import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import Chip from "@mui/material/Chip";
import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import { TextField, InputAdornment } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import api from '../services/api.js';
import { useEffect,useState } from "react";

function BarraFiltros({filtros}) {
  const {setBusqueda,setCategoriaSeleccionada,setFiltro}=filtros
  const seleccionFiltros = [
    
    "Mejor valorados",
    "Ofertas",
    
  ];
  const [categorias, setCategorias] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  useEffect(() => {
    fetchCategorias();
  }, []);
  const fetchCategorias = async () => {
      try {
        const response = await api.get("/categorias");
        if (response && response.data) {
          setCategorias(response.data);
        }
      } catch (error) {
        console.error("Error al obtener categorías:", error);
      }
    };
  //estado para que se activen o se desactiven los filtros, en este caso solo para el color nota:se inicia en un array por que ahi se van almacenar todos los botones seleccionados
  const [filtrosSeleccionado, setFiltrosSeleccionado] = React.useState([]);

  
  // Permitir solo un filtro seleccionado a la vez
  const toggleFilter = (filtro) => {
    setFiltrosSeleccionado((prev) => {
      if (prev.includes(filtro)) {
        setFiltro(false)
        // si ya estaba seleccionado, deseleccionar
        return [];
      }
      // seleccionar solo este filtro
      setFiltro(filtro);
      return [filtro];
    });
  };
  const handleChange2 = (event) => {
    setSelectedCategory(event.target.value);
    setCategoriaSeleccionada(event.target.value);
  };
  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value); 
    setBusqueda(e.target.value);
  }
  //estado para (otros handlers si son necesarios)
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
        {/* Chips para filtros */}
        <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', m: 2 }}>
          {seleccionFiltros.map((filtro) => {
            const selected = filtrosSeleccionado.includes(filtro);
            return (
              <Chip
                key={filtro}
                label={filtro}
                clickable
                onClick={() => toggleFilter(filtro)}
                color={selected ? 'success' : 'default'}
                variant={selected ? 'filled' : 'outlined'}
                sx={selected ? { bgcolor: '#66bb6a', color: '#fff' } : {}}
                
                
              />
            );
          })}
        </Box>
        <Box>
          <FormControl sx={{ m: 1, minWidth: 120 }} size="small">
            <InputLabel id="demo-select-small-label">Categoria</InputLabel>
            <Select
              sx={{ display: "flex", flexWrap: "nowrap" }}
              value={selectedCategory}
              label="Categoria"
              onChange={handleChange2}
            >
              <MenuItem value={false}>Todas</MenuItem>
              {
                categorias.map((categoria) => (
                  <MenuItem key={categoria.id} value={categoria.id}>{categoria.nombre}</MenuItem>
                ))
              }
            </Select>
          </FormControl>
          <TextField
            placeholder="Buscar..."
            variant="outlined"
            size="small"
            value={searchTerm}
            onChange={handleSearchChange}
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
