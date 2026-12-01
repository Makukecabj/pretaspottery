# Ideas para Pretas Pottery - Sitio Web de Cerámica Artesanal

Archivo generado el 2 de diciembre de 2026. Para consultar con tu hermana mañana.

## 📋 Estado Actual (YA IMPLEMENTADO)

| Característica | Detalle |
|---|---|
| **3 plantillas diferenciadas** | Elegante (mosaico), Moderno (grilla pareja), Rústico (carrusel) |
| **Favicon** | Monograma "PP" reemplazó el ícono anterior con "H" |
| **Selector de diseño** | Modal en primera visita, botón flotante "Diseño" y link en footer; persiste en `localStorage` |
| **Galería sin pies de foto** | Eliminados todos los textos sobre las imágenes; solo `alt` para accesibilidad |
| **Video home** | `videos/mary.mp4` integrado y verificado en producción |
| **Responsive** | Auditado en 320–1920px sin desbordes ni superposiciones |
| **Deploy** | https://pretaspottery.vercel.app (commit `b07b14b`, READY) |
| **Ubicación** | Ayacucho, Buenos Aires; WhatsApp +54 9 2255 41-2437 |

---

## 🎯 Funcionalidades Clave (Para Implementar)

### 1. **Tienda / Catálogo de Productos**
- Vender piezas de cerámica directamente (platos, vasos, decoraciones)
- Carrito de compras simple o integración con **MercadoPago**
- "Stock limitado" en piezas únicas
- Ficha de producto con precio, dimensiones, técnicas

### 2. **Sistema de Reserva de Cursos**
- Formulario de inscripción con fecha y hora
- Calendario de disponibilidad
- Sistema de pago o depósito para reservar cupo
- Datos: horarios, duración, nivel (principiante/intermedio/avanzado)

### 3. **Testimonios de Alumnos**
- Historias de estudiantes
- Fotos de sus trabajos realizados
- Valoraciones/calificaciones
- Genera confianza y comunidad

### 4. **Feed de Instagram Integrado**
- Mostrar últimas publicaciones automáticamente
- Ya tenés link a Instagram, pero traer el contenido al sitio lo hace más vivo
- Posible con widget embedding o API simple

---

## 📋 Otras Mejoras Importantes

### Formulario de Contacto Mejorado
- Campos: nombre, email, consulta, selector de interés (compra/curso/taller/sugerencia)
- Posible integración con Google Forms o sistema propio

### Sección "Nuestra Historia" Expandida
- Más fotos del taller, proceso de trabajo, fotos antiguas del inicio
- Artist statement / declaración del artista
- Proceso de creación en fotos paso a paso

### Galería con Categorías
- Filtrar por tipo: vasos, platos, decoración, tiles
- Filtrar por técnica: barro esmaltado, raku, escultura, etc.
- Facilita encontrar lo que el cliente busca

### Newsletter / Suscripción
- Para avisar de nuevos cursos, piezas o promociones
- Botón en footer, modal de bienvenida o sección específica
- Primer descuento para suscriptores (incentivo)

### Preguntas Frecuentes (FAQ)
- Sobre precios, horarios, ubicación, materiales
- Cómo llegar, políticas de cancelación, términos de venta
- Mejora SEO y reduce dudas de los clientes

### Dark Mode Manual
- Ya está listo el soporte, pero podrías añadir un switch en el footer
- Alternar entre light/dark persistido

### Animaciones Sutiles
- Entrada de elementos al hacer scroll (ya hay class `reveal`)
- Hover effects más suaves en botones y tarjetas
- Reducir motion para usuarios sensibles

### Imágenes Optimizadas
- Formato WebP automático
- `sizes` en las imágenes para cargar menos en móviles
- Lazy loading ya está en las imágenes

### Botón "Volver Arriba"
- Fijo en móvil para navigar largo contenido
- Especialmente útil en página de galería con muchas fotos

### Botón "Imprimir" / Descargar
- Para que los clientes puedan imprimir fotos de sus piezas favoritas
- O descargar la imagen en alta resolución

### SEO Local Optimizado
- Datos estructurados para "LocalBusiness" + "Art gallery" + "Course provider"
- Google My Business más completo
- Palabras clave: "cerámica Ayacucho", "talleres cerámica Buenos Aires", etc.

### Mapa Interactivo
- No solo el embed de Google Maps, sino con marker personalizado
- Dirección clickable, horario de taller, enlace a ruta desde la ubicación del cliente

---

## 💡 Ideas Según el Tipo de Cliente

### Si **venden piezas únicas**:
- Galería con "quick view" al pasar el mouse
- Información de precio al pasar el mouse
- Badge "stock limitado"
- Ficha de producto rápida

### Si **dan cursos**:
- Calendario de disponibilidad visible
- Horarios por día
- Sistema de reserva online
- Fotos de piezas hechas en cursos anteriores

### Si **es principalmente muestra/artística**:
- Slideshow hero más prominent
- Artist statement bien visible
- Proceso de creación en video (ya tenés `videos/mary.mp4`)

---

## 🚀 Priorización Recomendada (Qué hacer primero)

| Prioridad | Qué implementar | Por qué |
|---|---|---|
| **Alta** | Tienda/catalogo básico + formulario contacto | El objetivo principal es vender/captar consultas |
| **Alta** | Testimonios de alumnos + FAQs | Genera confianza rápidamente |
| **Media** | Sistema reserva de cursos + newsletter | Si ofrecen cursos, es esencial |
| **Media** | Galería con categorías + feed Instagram | Mejora experiencia de usuario |
| **Baja** | Dark mode manual + animaciones + print button | "Golositas" que mejoran pero no son críticas |

---

## 📱 Consideraciones Móvil (ya auditado)

- **Template A (Elegante)**: mosaico en 2 columnas móviles (no apilado)
- **Template B (Moderno)**: grilla de 2 columnas móviles (uniforme)
- **Template C (Rústico)**: carrusel que funciona en móvil con swipe táctil
- Sin desbordes en ningún dispositivo de 320px a 1920px
- Menú navegable hasta 1100px
- Selector de diseño persiste en móvil

---

## 🛠️ Próximos Pasos Técnicos

1. **Fotos reales de cerámica** - Las actuales son del hotel; reemplazar cuando tenga las piezas de tu hermana
2. **Contenido de productos/cursos** - Cargar descripciones, precios, horarios
3. **Integración de pago** - Si decides vender online
4. **Conexión con WhatsApp** - Auto-responder o agenda para consultas
5. **Google Maps embed** - Personalizar el mapa con ubicación exacta del taller

---

**Para discutir con tu hermana:** El sitio ya tiene una base muy sólida con los 3 templates diferenciados, gallery limpia y deploy en Vercel. Lo que más aportaría valor ahora es el contenido (productos/cursos) y los formularios de contacto/reserva. Los demás son "mejora continua" que pueden ir sumando poco a poco.