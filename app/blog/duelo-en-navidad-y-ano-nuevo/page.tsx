'use client'

import Link from 'next/link'
import Image from 'next/image'
import { ArrowLeft } from 'lucide-react'
import RelatedArticles from '@/components/RelatedArticles'
import { siteConfig } from '@/lib/seo'

export default function ArticuloDueloEnNavidadYAnoNuevo() {
  return (
    <article className="pt-28 pb-6 md:pt-32 md:pb-8">
      <div className="max-w-3xl mx-auto px-6">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-black hover:text-black/70 transition-colors mb-8"
        >
          <ArrowLeft size={18} />
          Volver al blog
        </Link>

        <header className="mb-8">
          <span className="text-xs text-black font-medium uppercase tracking-wider">Tanatología</span>
          <h1 className="text-3xl md:text-5xl text-black mt-3 mb-6 leading-tight font-semibold">
            Duelo en Navidad, Año Nuevo y Reyes: cuando las fiestas no se sienten igual
          </h1>
          <p className="text-black/60 italic">Por Lourdes Pérez | Tanatóloga y facilitadora de arte como terapia</p>
        </header>

        <div className="mb-12 rounded-2xl overflow-hidden">
          <Image
            src="/duelo-celebraciones.webp"
            alt="Duelo en tiempos de celebración: Navidad, Año Nuevo y Reyes cuando algo cambió"
            width={1672}
            height={941}
            priority
            className="w-full h-auto"
          />
        </div>

        <div className="prose prose-lg max-w-none text-black/80">
          <p>Hay fechas que esperamos todo el año.</p>
          <p>Las posadas, la cena de Nochebuena, el recalentado del 25, las uvas a medianoche, la rosca del 6 de enero. Son momentos que nos reúnen, que marcan cómo cerramos un ciclo y cómo empezamos otro.</p>
          <p>Normalmente asociamos estas celebraciones con una imagen de estar felices, de convivir, de reunirnos completos alrededor de una mesa. Las luces, la música, las fotos en redes, los abrazos.</p>
          <p>Pero ¿qué pasa cuando algo en nuestra vida cambió? ¿Qué pasa cuando perdimos a alguien, cuando nos mudamos de ciudad, cuando una relación terminó o cuando llegó un diagnóstico?</p>
          <p>En ese momento, las celebraciones adquieren otro significado. A esa experiencia la llamamos duelo.</p>

          <h2 className="text-2xl md:text-3xl text-black font-semibold mt-8 mb-4">Qué son los rituales y por qué importan tanto</h2>

          <p>Los rituales nos dan pertenencia. Nos recuerdan de dónde venimos, quiénes somos como familia y qué nos une. Le dan al tiempo un orden y una continuidad: año con año, nos devuelven a un lugar conocido.</p>
          <p>Cuando la vida cambia, el ritual se transforma con ella. Lo que antes nos daba certeza ahora nos confronta con aquello que ya no es igual. Una pérdida mueve nuestras raíces, y el ritual, que era refugio, se convierte en el espacio donde la ausencia se hace más visible. Por eso estas fiestas no se viven solo como una celebración: también nos invitan a mirar lo que hemos atravesado y a preguntarnos cómo queremos honrarlo.</p>

          <h2 className="text-2xl md:text-3xl text-black font-semibold mt-8 mb-4">Cada fecha trae lo suyo</h2>

          <p>Cada una de estas fechas tiene su propio significado, y por eso cada una puede hacer presentes duelos distintos.</p>
          <p><strong>Navidad</strong> nos conecta con lo familiar. Las posadas, las reuniones de trabajo, los intercambios y el reencuentro con personas que vemos una vez al año. Es la mesa compartida y, para muchas familias, también la silla vacía.</p>
          <p><strong>Año Nuevo</strong> marca el cierre de un ciclo. Es tiempo de hacer balance: lo que logramos, lo que quedó pendiente y lo que soñábamos sin que llegara. Aparecen las expectativas, los propósitos y la presión de iniciar con fuerza, aun cuando por dentro estés buscando sostenerte.</p>
          <p><strong>Reyes Magos</strong> guarda la ilusión de los hijos. Los regalos, la mañana del 6 y el deseo de que todo salga bien para ellos, aunque tú estés atravesando un momento difícil.</p>

          <h2 className="text-2xl md:text-3xl text-black font-semibold mt-8 mb-4">Las fiestas también son memoria</h2>

          <p>Estas fechas están hechas de olores, sabores, canciones y presencias. Cada detalle despierta un recuerdo, y muchas veces la tristeza aparece sin aviso: al escuchar un villancico, al abrir la caja de los adornos, al reconocer un aroma.</p>
          <p>El duelo no es lineal; se mueve en olas. Aunque hayas avanzado en tu proceso, en las fiestas el dolor puede regresar y muchas emociones pueden volver a moverse. No significa un retroceso: es la señal de que aquello que perdiste fue importante.</p>
          <p>Con frecuencia, los días previos pesan más que la fecha misma. Para muchas personas la angustia empieza un mes antes, cuando aparecen las canciones, las luces y los preparativos. Surgen preguntas que inquietan: qué voy a hacer, con quién voy a estar, cómo voy a sostener esa noche. La espera también es parte del duelo.</p>

          <h2 className="text-2xl md:text-3xl text-black font-semibold mt-8 mb-4">La primera vez sin alguien</h2>

          <p>La primera vez que vivimos estas fiestas sin alguien, cada tradición nos recuerda su ausencia: su lugar en la mesa, su voz en el brindis, los gestos que solo esa persona tenía.</p>
          <p>Ese año puede sentirse como el más fuerte. También puede ocurrir lo contrario: vivirlo en shock, desde la negación, casi en automático. La mente va asimilando poco a poco lo ocurrido y el corazón todavía no alcanza a sentirlo todo.</p>
          <p>Por eso, en ocasiones, el segundo año se siente con mayor intensidad. La protección inicial se disipa, la realidad se asienta, las personas alrededor preguntan menos y aparece la idea de que ya deberías estar mejor. Si lo estás viviendo, es parte del movimiento natural del duelo.</p>

          <h2 className="text-2xl md:text-3xl text-black font-semibold mt-8 mb-4">Cuando las fiestas te encuentran en otro lugar</h2>

          <p>Hay quienes viven estas fechas lejos de su familia y de su tierra por primera vez, porque se mudaron de ciudad o de país, o porque la vida los llevó a estudiar o trabajar en otro sitio. Aunque haya sido una decisión elegida, el cuerpo recuerda lo que dejó atrás: los aromas de la cocina familiar, el idioma de la sobremesa, la calidez de esas reuniones.</p>
          <p>Esto también es duelo. Es posible sentirte en tu lugar y, al mismo tiempo, extrañar lo que dejaste; ambas experiencias conviven.</p>

          <h2 className="text-2xl md:text-3xl text-black font-semibold mt-8 mb-4">Cuando lo que cambió no fue una muerte</h2>

          <p>Hay pérdidas que nadie reconoce. Una separación. Hijos que este año cenan con su papá o con su mamá. Una mascota que ya no está. Un embarazo que no llegó. Una familia distanciada. Como nadie las nombra, se viven en silencio, y en las fiestas se vuelven más presentes.</p>
          <p>También está lo que llega con un diagnóstico, propio o de alguien que amas. Las celebraciones invitan a hacer planes, y cuando el futuro se volvió incierto, mirar hacia adelante duele. Puede aparecer el duelo anticipado: imaginar la próxima Navidad sin esa persona aunque siga aquí. Es una de las formas en que el amor se prepara.</p>
          <p>Lo que sientes es real. Una pérdida no necesita una muerte para ser significativa.</p>

          <h2 className="text-2xl md:text-3xl text-black font-semibold mt-8 mb-4">Cuando la economía cambió</h2>

          <p>Estas fiestas también se miden en regalos, cenas, viajes e intercambios. Cuando un trabajo terminó, llegó una deuda o una separación modificó la estabilidad, aparece otra pérdida: la de no poder ofrecer lo de antes.</p>
          <p>Muchas veces se vive con vergüenza y en silencio. Pero lo que la gente recuerda de una celebración no es cuánto costó, sino lo que se vivió en ella. Una cena sencilla o una rosca compartida también tienen un profundo valor.</p>

          <h2 className="text-2xl md:text-3xl text-black font-semibold mt-8 mb-4">Lo que puedes hacer en estas fechas</h2>

          <p>La clave está en el equilibrio. Ni aislarte por completo ni sobreexigirte para cumplir con todo lo que se espera de ti. Puedes elegir algunas fiestas y dejar pasar otras.</p>
          <p><strong>Escucha cómo te sientes.</strong> Antes de decir sí a todo, pregúntate qué necesitas y qué te da paz.</p>
          <p><strong>Haz un plan A, B y C.</strong> A: voy a toda la cena. B: voy un par de horas. C: paso a saludar y me despido.</p>
          <p><strong>Avisa antes.</strong> Comparte con las personas cercanas que quizá te retires temprano. Así llegas con más calma y sin la presión de dar explicaciones.</p>
          <p><strong>Ten tu salida.</strong> Encuentra una manera de tener independencia para irte en el momento que lo desees. Saber que puedes retirarte hace más fácil quedarte.</p>
          <p><strong>Ajusta sobre la marcha.</strong> Lo que sentías por la mañana puede cambiar por la tarde, y es válido modificar tus planes.</p>
          <p><strong>Crea un ritual propio.</strong> Una vela, una foto, su platillo favorito, una esfera con su nombre, un brindis. No importa qué tan grande o pequeño sea; lo importante es que tenga sentido para ti.</p>
          <p><strong>Cierra el año a tu manera.</strong> En lugar de propósitos, tres preguntas: qué aprendí, qué suelto, qué me llevo.</p>
          <p><strong>Cuida tu cuerpo.</strong> Dormir, comer, caminar, tomar agua. El duelo también se siente en la piel y en el pecho.</p>
          <p><strong>Busca a una persona.</strong> Una sola con quien puedas hablar con honestidad estos días.</p>
          <p><strong>Pide ayuda concreta.</strong> Con la cena, los regalos o los niños.</p>
          <p>Algunas frases para poner límites:</p>
          <ul className="list-disc pl-6 space-y-2 my-4">
            <li>“Este año está siendo difícil para mí. Voy a ir, pero solo un rato.”</li>
            <li>“Esta Navidad no entro al intercambio, pero sí llego a cenar.”</li>
          </ul>

          <h2 className="text-2xl md:text-3xl text-black font-semibold mt-8 mb-4">Cómo acompañar a alguien en duelo</h2>

          <p>Si alguien cercano está viviendo una pérdida, tu presencia es una forma de sostén.</p>
          <ul className="list-disc pl-6 space-y-2 my-4">
            <li><strong>Pregunta, no supongas.</strong> “¿Cómo quieres pasar estos días?”</li>
            <li><strong>Incluye a la persona.</strong> Invita sin presionar y deja claro que puede irse cuando quiera.</li>
            <li><strong>Respeta su decisión.</strong> Si no quiere ir, o solo puede estar unos momentos, acéptalo sin tomarlo como algo personal. Que haya llegado a la reunión no significa que esté bien.</li>
            <li><strong>Nombra a quien falta.</strong> A la mayoría le alivia que alguien lo recuerde. Una frase sencilla basta: “Sé que esta Navidad es distinta para ti.”</li>
            <li><strong>Ofrece ayuda específica.</strong> “Paso por ti”, “yo llevo la cena”, “me quedo con los niños un rato”.</li>
            <li><strong>Escucha sin querer arreglar.</strong> Evita “échale ganas”, “todo pasa por algo” o “al menos...”. Mejor: “aquí estoy”, “conmigo no tienes que estar bien”.</li>
            <li><strong>Escríbele en las fechas difíciles.</strong> El 24, el 31 y el 6 de enero.</li>
            <li><strong>Mantén tu presencia en enero,</strong> cuando las fiestas terminan y el acompañamiento suele disminuir.</li>
          </ul>

          <h2 className="text-2xl md:text-3xl text-black font-semibold mt-8 mb-4">Para cerrar</h2>

          <p>Estas fechas intensifican todo lo que ya sentimos, y eso no significa que algo esté mal contigo. Detrás de muchas fotos felices hay alguien extrañando, preocupado o cansado.</p>
          <p>No se trata de dejar atrás lo que ya no está, sino de encontrar una manera distinta de atravesar estas fiestas y aprender, a tu ritmo, a convivir con esa ausencia. Que estas fechas se vivan desde lo que hoy necesitas, y no desde lo que se espera de ti.</p>
        </div>

        <div className="mt-16 p-8 bg-[#B2F7EF]/10 rounded-2xl border border-[#B2F7EF] text-center">
          <h3 className="text-2xl text-black mb-4 font-semibold">No tienes que vivir esto en soledad</h3>
          <p className="text-black/70 mb-6 max-w-xl mx-auto">
            En ColorMe acompaño procesos de duelo, pérdida y transformación desde la tanatología y el arte como terapia, en sesiones en línea. La primera sesión de orientación es gratuita y sin compromiso: un espacio para hablar de lo que estás viviendo y descubrir qué necesitas.
          </p>
          <a
            href={siteConfig.calendly}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-4 bg-[#B2F7EF] text-black rounded-full font-medium hover:bg-[#B2F7EF]/80 transition-all"
          >
            Quiero agendar mi sesión de orientación gratuita
          </a>
        </div>

        <RelatedArticles currentSlug="duelo-en-navidad-y-ano-nuevo" category="tanatologia" />
      </div>
    </article>
  )
}
