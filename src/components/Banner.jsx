import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import { Box } from "@mui/material";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { imagenesBanner } from "../data/imagenesBanner";
function Banner() {
  

  return (
    <>
      <div >
        <Swiper
          modules={[ Pagination, Autoplay]}
          loop={true}
          pagination={{ clickable: true }}
          autoplay={{ delay: 4000 }}
          breakpoints={{
            0: {
              slidesPerView: 1,
              slidesPerGroup: 1,
            
            },
            900: {
              slidesPerView: 2,
              slidesPerGroup: 2,
            },
          }}
          style={{
            "--swiper-pagination-color": "#66bb6a", // color de la pagina activa
          }}
        >
          {imagenesBanner.map((img, i) => (
            <div className="grip">
              <SwiperSlide key={i} >
                <Box
                  sx={{
                    height: "100%",
                  }}
                >
                  <img className="mb-10 w-full" src={img.url} />
                </Box>
              </SwiperSlide>
            </div>
          ))}
        </Swiper>
      </div>
    </>
  );
}

export default Banner;
