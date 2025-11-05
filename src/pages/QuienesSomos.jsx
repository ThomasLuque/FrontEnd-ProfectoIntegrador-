import React from "react";

const QuienesSomos = () => {
  return (
    <div className=" bg-[url('https://png.pngtree.com/background/20210715/original/pngtree-quiet-beautiful-gold-leaf-plant-green-yellow-white-natural-background-picture-image_1284095.jpg')] bg-cover bg-center min-h-screen flex items-center justify-center px-4 py-10">
      {/* Card contenedora */}{" "}
      <section className="bg-white/80 backdrop-blur-xs shadow-2xl rounded-3xl flex flex-col items-center text-center text-green-900 px-6 py-12 w-full max-w-6xl">
        {/* Encabezado */}{" "}
        <div id='encabezado' className="max-w-3xl mb-16">
          {" "}
          <h1 className="text-5xl font-bold text-green-800 mb-6">
            Natural Wish{" "}
          </h1>{" "}
          <p className="text-lg leading-relaxed text-green-900">
            En <span className="font-semibold">Natural Wish</span> creemos en un
            mundo más verde. Creamos productos reciclados que combinan diseño,
            funcionalidad y compromiso con el planeta.{" "}
          </p>{" "}
        </div>
        {/* Contenido principal */}
        <div className="flex flex-col gap-20 w-full max-w-5xl">
          {/* Bloque 1 */}
          <div className="flex flex-col md:flex-row items-center justify-center gap-10">
            <img
              src="https://www.leonardo-gr.com/wp-content/uploads/2022/05/residuo.jpg"
              alt="Proceso de reciclaje"
              className="w-full max-w-md rounded-2xl shadow-lg"
            />
            <p className="max-w-md text-green-900 text-lg leading-relaxed">
              Transformamos materiales reciclados en productos únicos y
              sustentables, reduciendo el impacto ambiental y fomentando un
              consumo responsable. Nuestro proceso combina técnicas artesanales
              con controles de calidad modernos para garantizar que cada pieza
              sea duradera y estéticamente atractiva. Además trabajamos con
              proveedores locales para cerrar el ciclo y apoyar economías
              regionales.
            </p>
          </div>

          {/* Bloque 2 */}
          <div className="flex flex-col md:flex-row-reverse items-center justify-center gap-10">
            <img
              src="https://texlimca.com/api/wp-content/uploads/2024/10/Contenedores-de-reciclaje-segun-sus-colores-y-usos1-scaled.jpg"
              alt="Equipo de trabajo"
              className="w-full max-w-md rounded-2xl shadow-lg"
            />
            <p className="max-w-md text-green-900 text-lg leading-relaxed">
            Nuestro equipo está comprometido con el cambio y la mejora
            continua. Cada pieza cuenta una historia de respeto hacia la
            naturaleza y el trabajo artesanal: desde la selección de
            materiales hasta el acabado final supervisado manualmente. Nos
            enfocamos en procesos transparentes, capacitación constante y
            buenas prácticas laborales para que el impacto social sea tan
            importante como el ambiental.
            </p>
          </div>

          {/* Bloque 3 */}
          <div className="flex flex-col md:flex-row items-center justify-center gap-10">
            <img
              src="https://aseca.com/wp-content/uploads/2020/06/Todo-reciclaje.png"
              alt="Productos ecológicos"
              className="w-full max-w-md rounded-2xl shadow-lg"
            />
            <p className="max-w-md text-green-900 text-lg leading-relaxed">
            Buscamos inspirar a más personas a elegir productos sostenibles y
            a comprender el valor real detrás de cada compra. Creemos que
            las pequeñas decisiones diarias —elegir materiales reciclados,
            priorizar la calidad sobre la cantidad, reparar en lugar de
            desechar— pueden sumar cambios significativos a largo plazo.
            Nuestra misión es ofrecer opciones que faciliten ese camino hacia
            un futuro más limpio y verde.
            </p>
          </div>
        </div>
        {/* Sección de preguntas frecuentes */}
        <div id='preguntas-frencuentes' className="w-full max-w-4xl mt-12 px-4">
          <h2 className="text-2xl font-semibold text-green-800 mb-6">Preguntas frecuentes</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white/90 p-6 rounded-xl shadow-md">
              <h3 className="text-lg font-medium text-green-800 mb-2">¿Son artesanales?</h3>
              <p className="text-green-900 leading-relaxed">
                Sí. Muchas de nuestras piezas se producen de forma artesanal,
                combinando técnicas manuales con procesos de control de
                calidad. Trabajamos con talleres locales y artesanos para
                preservar técnicas tradicionales y garantizar acabados
                responsables.
              </p>
            </div>

            <div className="bg-white/90 p-6 rounded-xl shadow-md">
              <h3 className="text-lg font-medium text-green-800 mb-2">¿Cuánto cuesta el envío?</h3>
              <p className="text-green-900 leading-relaxed">
                El coste de envío depende de la zona geográfica, el tamaño y el
                peso del pedido. El precio exacto se calcula en el paso de
                pago antes de finalizar la compra. Ocasionalmente ofrecemos
                promociones con envío gratuito para compras que superen un
                determinado importe.
              </p>
            </div>

            <div className="bg-white/90 p-6 rounded-xl shadow-md">
              <h3 className="text-lg font-medium text-green-800 mb-2">¿Tienen garantía?</h3>
              <p className="text-green-900 leading-relaxed">
                Sí. Ofrecemos garantía contra defectos de fabricación. Si
                recibes un producto con algún defecto, contáctanos a través
                del soporte y te indicaremos el proceso para cambio o
                devolución. Conserva el comprobante de compra para agilizar
                la gestión.
              </p>
            </div>

            <div className="bg-white/90 p-6 rounded-xl shadow-md">
              <h3 className="text-lg font-medium text-green-800 mb-2">¿Colaboran con alguna causa ecológica?</h3>
              <p className="text-green-900 leading-relaxed">
                Sí. Colaboramos con iniciativas locales y proyectos que
                promueven la sostenibilidad y el cuidado del entorno. Además
                priorizamos proveedores responsables y buscamos cerrar el
                ciclo productivo trabajando con materiales reciclados.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default QuienesSomos;
