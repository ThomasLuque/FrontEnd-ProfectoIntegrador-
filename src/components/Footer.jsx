import { Box, IconButton, List, ListItem, Typography } from "@mui/material";
import logoNaturalWish from "../data/logoNaturalWish.png";
import InstagramIcon from "@mui/icons-material/Instagram";
import FacebookIcon from "@mui/icons-material/Facebook";
import TwitterIcon from "@mui/icons-material/Twitter";
import Link from "@mui/material/Link";
import { pages } from "../data/page-label.js";
import { Link as Linkeo } from "react-router-dom";

import SendOutlinedIcon from "@mui/icons-material/SendOutlined";
import { preguntas } from "../data/preguntasFrecuentes.js";
function Footer() {
  const socialIcons = [
    { icon: <FacebookIcon sx={{ color: "green" }} />, name: "facebook",href:'https://www.facebook.com' },
    { icon: <InstagramIcon sx={{ color: "green" }} />, name: "instagram",href:'https://www.instagram.com' },
    { icon: <TwitterIcon sx={{ color: "green" }} />, name: "twitter",href:'https://x.com' },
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
                  <Linkeo to={p.path} color="inherit" underline="hover" onClick={() => setTimeout(() => window.scrollTo(0, 0), 0)}>
                    {p.label}
                  </Linkeo>                  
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
                <Linkeo to="/quienesSomos#preguntas-frecuentes" color="inherit" underline="hover" className="hover:cursor-pointer"   >
                  {p}
                </Linkeo>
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
                    href={r.href}
                    target='_blank'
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
              <div className="flex flex-row mt-3 items-center gap-3">
          <a
  href="https://mail.google.com/mail/?view=cm&fs=1&to=soportenatural@mailinator.com&su=Consulta%20de%20soporte&body=Hola%2C%20necesito%20ayuda%20con..."
  target="_blank"
  rel="noopener noreferrer"
  aria-label="Contactar soporte por correo"
  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/20 transition-shadow shadow-sm"
>
  <SendOutlinedIcon sx={{ fontSize: 18, color: 'white' }} />
  <span className="text-sm">Haz clic aquí</span>
</a>
              </div>
            </div>
          </Box>
        </div>
      </div>
      <div className="bg-green-950 text-white text-center">
        Derechos de autor (© 2025 Natural Wish)
      </div>
    </>
  );
}

export default Footer;
