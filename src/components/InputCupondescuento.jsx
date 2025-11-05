import {
  Paper,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
} from "@mui/material";
import axios from "axios";
import { useState } from "react";
import useAuth from "../hooks/useAuth";

function InputCunponDescuento() {
  const { cupon, setCupon } = useAuth();
  const [inputValue, setInputValue] = useState("");
  const [error, setError] = useState(null);
  const [openModal, setOpenModal] = useState(false);
  const [modalType, setModalType] = useState(null); // "success" | "remove"

  const aplicarCupon = async () => {
    if (!inputValue) return;
    try {
      const response = await axios.get(
        `http://localhost:3000/api/cuponDescuento/validar/${inputValue}`
      );
      setCupon(response.data);
      setError(null);
      setModalType("success");
      setOpenModal(true);
    } catch {
      setError("❌ Error al buscar cupón");
      setCupon(null);
    }
  };

  const quitarCupon = () => {
    setInputValue("");
    setCupon(null);
    setError(null);
    setModalType("remove");
    setOpenModal(true);
  };

  return (
    <div className="flex justify-center">
      <Paper
        sx={{
          padding: 3,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 2,
          minWidth: "320px",
        }}
      >
        <h3 className="text-lg font-semibold mb-2">Aplicar cupón de descuento</h3>

        <input
          className="p-2 rounded-xl border border-gray-400 w-full focus:outline-none focus:ring-2 focus:ring-green-500"
          value={inputValue}
          placeholder="Escribe tu cupón aquí"
          type="text"
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") aplicarCupon();
          }}
        />

        <div className="flex gap-3 mt-2">
          <button
            className="px-3 py-1 text-red-600 rounded-xl border border-red-600 hover:bg-red-50"
            onClick={quitarCupon}
          >
            Quitar cupón
          </button>
          <button
            className="px-3 py-1 text-green-600 rounded-xl border border-green-600 hover:bg-green-50"
            onClick={aplicarCupon}
          >
            Aplicar cupón
          </button>
        </div>

        {error && <div className="mt-3 text-red-600 font-medium">{error}</div>}
      </Paper>

      {/* Modal dinámico */}
      <Dialog open={openModal} onClose={() => setOpenModal(false)}>
        {modalType === "success" && cupon && (
          <>
            <DialogTitle className="text-green-700">
              🎉 Cupón aplicado con éxito
            </DialogTitle>
            <DialogContent>
              <p className="mb-2">¡Tu cupón fue validado correctamente!</p>
              <p>
                Cupón aplicado:{" "}
                <span className="font-semibold">{cupon.nombre}</span>
              </p>
              <p>
                Descuento:{" "}
                <span className="font-semibold">
                  -{cupon.porcentajeDescuento}%
                </span>
              </p>
            </DialogContent>
          </>
        )}

        {modalType === "remove" && (
          <>
            <DialogTitle className="text-red-600">❌ Cupón eliminado</DialogTitle>
            <DialogContent>
              <p>El cupón fue quitado correctamente.</p>
            </DialogContent>
          </>
        )}

        <DialogActions>
          <Button
            onClick={() => setOpenModal(false)}
            color={modalType === "success" ? "success" : "error"}
            variant="contained"
          >
            Aceptar
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
}

export default InputCunponDescuento;
