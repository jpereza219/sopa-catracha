import LegalPage from "../components/LegalPage";

export const metadata = {
  title: "Política de privacidad — Sopa Catracha",
  description: "Cómo Sopa Catracha trata los datos que compartes en rutacatracha.com.",
};

export default function PrivacidadPage() {
  return (
    <LegalPage title="Política de privacidad" updated="11 de diciembre de 2026">
      <p>
        En Sopa Catracha (rutacatracha.com) cuidamos la poca información que nos compartes.
        Esta página explica qué datos recibimos, para qué los usamos y cómo pedir que los borremos.
      </p>

      <section>
        <h2>Quién es responsable</h2>
        <p>
          Juan José Pérez, autor de la serie Sopa Catracha. Puedes escribirnos por WhatsApp al{" "}
          <a href="https://wa.me/50431590442" target="_blank" rel="noopener noreferrer">+504 3159-0442</a> o al correo{" "}
          <a href="mailto:honorconsultancyservices@gmail.com">honorconsultancyservices@gmail.com</a>.
        </p>
      </section>

      <section>
        <h2>Qué datos recibimos</h2>
        <ul>
          <li><strong>Correo electrónico</strong>, si te suscribes en «No te pierdas ninguna novedad».</li>
          <li>
            <strong>Datos de tu pedido</strong> (nombre, teléfono y lugar de entrega), si compras en Honduras
            escribiéndonos por WhatsApp.
          </li>
        </ul>
        <p>No pedimos ni guardamos datos de tarjetas ni de cuentas bancarias en este sitio.</p>
      </section>

      <section>
        <h2>Para qué los usamos</h2>
        <ul>
          <li>Avisarte cuando salga un nuevo volumen o haya novedades de la serie.</li>
          <li>Coordinar tu pedido, el pago y la entrega.</li>
        </ul>
        <p>No vendemos ni compartimos tus datos con nadie para fines publicitarios.</p>
      </section>

      <section>
        <h2>Servicios de terceros</h2>
        <ul>
          <li><strong>Formspree</strong> recibe los correos del formulario de novedades.</li>
          <li><strong>Vercel</strong> aloja el sitio y puede registrar datos técnicos básicos de las visitas.</li>
          <li><strong>WhatsApp</strong> gestiona las conversaciones de compra.</li>
          <li>
            <strong>Amazon</strong>, <strong>Instagram</strong> y <strong>TikTok</strong>: al seguir esos enlaces
            sales de este sitio y aplican sus propias políticas de privacidad.
          </li>
        </ul>
      </section>

      <section>
        <h2>Cookies</h2>
        <p>Este sitio no usa cookies de publicidad ni de seguimiento.</p>
      </section>

      <section>
        <h2>Tus derechos</h2>
        <p>
          Puedes pedirnos en cualquier momento que te demos de baja de las novedades o que borremos tus datos.
          Escríbenos por WhatsApp o por correo y lo hacemos.
        </p>
      </section>

      <section>
        <h2>Cambios a esta política</h2>
        <p>Si cambiamos esta política, publicaremos la nueva versión en esta página con su fecha.</p>
      </section>
    </LegalPage>
  );
}
