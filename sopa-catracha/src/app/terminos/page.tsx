import LegalPage from "../components/LegalPage";

export const metadata = {
  title: "Términos y condiciones — Sopa Catracha",
  description: "Condiciones de uso de rutacatracha.com y de compra de los libros Sopa Catracha.",
};

export default function TerminosPage() {
  return (
    <LegalPage title="Términos y condiciones" updated="11 de diciembre de 2026">
      <p>
        Al usar rutacatracha.com o comprar un libro de la serie Sopa Catracha aceptas estos términos.
      </p>

      <section>
        <h2>Sobre el sitio</h2>
        <p>
          Este sitio presenta los libros de sopas de letras Sopa Catracha y la forma de comprarlos.
          Procuramos que la información esté al día, pero puede cambiar sin aviso.
        </p>
      </section>

      <section>
        <h2>Compras en Amazon</h2>
        <p>
          Las compras hechas en Amazon las gestiona Amazon: pago, envío, devoluciones y reembolsos
          se rigen por sus propias condiciones.
        </p>
      </section>

      <section>
        <h2>Compras en Honduras</h2>
        <ul>
          <li>El pedido se hace escribiéndonos por WhatsApp al +504 3159-0442.</li>
          <li>El precio de Sopa Catracha Vol. 1 es de L.250 con entrega en Tegucigalpa.</li>
          <li>La forma de pago, el lugar y la fecha de entrega se acuerdan en esa conversación.</li>
          <li>
            Los precios pueden cambiar; vale el precio que te confirmemos por WhatsApp al apartar tu ejemplar.
          </li>
          <li>Los ejemplares están sujetos a disponibilidad.</li>
          <li>
            Si tu libro llega dañado o con defectos de impresión, escríbenos por WhatsApp y buscamos una solución.
          </li>
        </ul>
      </section>

      <section>
        <h2>Propiedad intelectual</h2>
        <p>
          Los puzzles, textos, ilustraciones, logotipos e imágenes de Sopa Catracha son obra de Juan José Pérez.
          Puedes usar los libros para tu uso personal y familiar, pero no copiarlos, revenderlos ni
          distribuirlos sin permiso por escrito.
        </p>
      </section>

      <section>
        <h2>Enlaces a otros sitios</h2>
        <p>
          El sitio enlaza a Amazon, WhatsApp, Instagram y TikTok. No controlamos esos servicios ni
          respondemos por su contenido o funcionamiento.
        </p>
      </section>

      <section>
        <h2>Cambios y ley aplicable</h2>
        <p>
          Podemos actualizar estos términos; la versión vigente es la publicada en esta página.
          Se rigen por las leyes de la República de Honduras.
        </p>
      </section>

      <section>
        <h2>Contacto</h2>
        <p>
          ¿Dudas? Escríbenos por{" "}
          <a href="https://wa.me/50431590442" target="_blank" rel="noopener noreferrer">WhatsApp</a> o al correo{" "}
          <a href="mailto:honorconsultancyservices@gmail.com">honorconsultancyservices@gmail.com</a>.
        </p>
      </section>
    </LegalPage>
  );
}
