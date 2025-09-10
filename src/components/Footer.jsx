import { Box, IconButton, List, ListItem, Typography } from "@mui/material";
import logoNaturalWish from "../data/logoNaturalWish.png";
import InstagramIcon from "@mui/icons-material/Instagram";
import FacebookIcon from "@mui/icons-material/Facebook";
import TwitterIcon from "@mui/icons-material/Twitter";
import Link from "@mui/material/Link";
import { pages } from "../data/page-label.js";
import TextField from "@mui/material/TextField";
import SendOutlinedIcon from "@mui/icons-material/SendOutlined";
import { preguntas } from "../data/preguntasFrecuentes.js";
function Footer() {
  const socialIcons = [
    { icon: <FacebookIcon sx={{ color: "green" }} />, name: "facebook" },
    { icon: <InstagramIcon sx={{ color: "green" }} />, name: "instagram" },
    { icon: <TwitterIcon sx={{ color: "green" }} />, name: "twitter" },
  ];
  return (
    <>
      <div className="grid lg:grid-cols-6 bg-green-900 text-white md:grid-cols-1 pt-3">
        <div className="col-span-1">
          <Box
            sx={{
              display: "flex",
              justifyContent: "star",
              alignItems: "center",
            }}
          >
            <List>
              {pages.map((p) => (
                <ListItem key={p.id}>
                  <Link path={p.path} color="inherit" underline="hover">
                    {p.label}
                  </Link>
                </ListItem>
              ))}
            </List>
          </Box>
        </div>
        <div className="col-span-1 pt-3 ">
          <Typography>Preguntas frecuentes:</Typography>
          <List>
            {preguntas.map((p, i) => (
              <ListItem key={i}>
                <Link color="inherit" underline="hover">
                  {p}
                </Link>
              </ListItem>
            ))}
          </List>
        </div>
        <div className="col-span-2">
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexDirection: "column",
            }}
          >
            <img src={logoNaturalWish} alt="" className="w-25" />
            <Typography>NATURAL WISH</Typography>

            <List sx={{ display: "flex", flexDirection: "row" }}>
              {socialIcons.map((r, i) => (
                <ListItem key={i} sx={{ display: "flex" }}>
                  <Link
                    underline="none"
                    color="inherit"
                    sx={{ display: "flex", flexDirection: "column" }}
                  >
                    <IconButton>{r.icon}</IconButton>
                    <Typography>{r.name}</Typography>
                  </Link>
                </ListItem>
              ))}
            </List>
          </Box>
        </div>
        <div className="col-span-2">
          <Box sx={{ padding: 0 }}>
            <Typography sx={{ textAlign: "center", margin: 2 }}>
              CONTACTANOS
            </Typography>
            <div className="flex flex-col justify-center items-center ">
              <Typography>
                Ante cualquier consulta, no dudes en contactarnos. ¡Estamos para
                ayudarte!
              </Typography>
              <div className="flex flex-row mt-3">
                <TextField
                  id="outlined-helperText"
                  label="Email"
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      "& fieldset": {
                        borderColor: "white", // borde por defecto
                      },
                    },
                    input: {
                      color: "white",
                    },
                    // Cambiar color del label
                    "& .MuiInputLabel-root": {
                      color: "white",
                    },
                  }}
                ></TextField>
                <IconButton sx={{ color: "white" }}>
                  <SendOutlinedIcon></SendOutlinedIcon>
                </IconButton>
              </div>
            </div>
          </Box>
        </div>
      </div>
      <div className="bg-green-950 text-white">
        Derechos de autor (© 2025 Natural Wish)
      </div>
    </>
  );
}

export default Footer;
