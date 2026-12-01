# Hallazgo: tienda de dropshipping en Shopify + DSers

Guía paso a paso para montar la tienda con el tema incluido en esta carpeta y conectarla con DSers (AliExpress).

## Qué hay en esta carpeta

| Ruta | Qué es |
|---|---|
| `hallazgo-theme.zip` | El tema listo para subir a Shopify (Online Store 2.0). |
| `theme/` | El código fuente del tema (Liquid, CSS y JS), por si quieres editarlo. |
| `preview/` | Vista previa estática de la portada y de una ficha de producto. Las fotos son renders 3D de muestra. |

## Por qué Shopify

DSers funciona con varias plataformas (Shopify, WooCommerce, Wix y otras), pero **Shopify es la opción recomendada**:

- DSers nació como app de Shopify y ahí es donde tiene más funciones: pedidos en bloque, sincronización automática del número de seguimiento y mapeo avanzado de variantes.
- Shopify se encarga del hosting, el checkout seguro, los pagos y los correos al cliente. No tienes que mantener un servidor (como en WooCommerce).
- El tema de esta carpeta está hecho para Shopify.

## Parte 1. Crear la tienda en Shopify

1. Crea una cuenta en shopify.com (hay periodo de prueba). Elige el país desde el que venderás: define la moneda y los impuestos.
2. **Sube el tema:** *Tienda online → Temas → Agregar tema → Subir archivo .zip* y elige `hallazgo-theme.zip`. Luego pulsa *Publicar*.
3. **Crea las colecciones** (*Productos → Colecciones*): por ejemplo `Cocina`, `Hogar y orden`, `Escritorio`, `Viaje`. Usa colecciones automáticas por etiqueta (por ejemplo, etiqueta `cocina`) para que los productos importados con DSers entren solos.
4. **Crea las páginas** (*Tienda online → Páginas*) y elige la plantilla de la derecha:
   | Página | Plantilla |
   |---|---|
   | Rastrear pedido (`/pages/rastrear-pedido`) | `page.tracking` |
   | Contacto (`/pages/contacto`) | `page.contact` |
   | Preguntas frecuentes | `page.faq` |
   | Envíos (`/pages/envios`) | `page` (escribe tus plazos y costos) |
5. **Menús** (*Tienda online → Navegación*):
   - `main-menu`: Cocina, Hogar y orden, Escritorio, Viaje, Rastrear pedido.
   - `footer`: Envíos, Devoluciones, Contacto, Preguntas frecuentes, Rastrear pedido.
6. **Personaliza el tema** (*Temas → Personalizar*):
   - En la portada, en *Lista de categorías*, asigna cada bloque a su colección.
   - En *Colección destacada*, elige la colección de más vendidos.
   - Sube la imagen principal (2400 × 1050 px) y la versión para móvil (1200 × 1200 px).
   - En *Configuración del tema → Envíos y devoluciones*, ajusta los días de entrega mínimos y máximos, los días para devolver y el monto de envío gratis. Esos números aparecen en la ficha de producto, en el carrito y en la barra de envío gratis.
7. **Políticas** (*Configuración → Políticas*): reembolsos, privacidad, términos y envíos. Shopify tiene plantillas; adáptalas a los plazos reales de tus proveedores.
8. **Pagos** (*Configuración → Pagos*): activa Shopify Payments (si está disponible en tu país) y PayPal.
9. **Envíos** (*Configuración → Envíos y entregas*): crea una tarifa gratis para pedidos desde tu monto mínimo (por defecto 39) y una tarifa fija por debajo.
10. **Filtros de colección:** instala la app gratuita *Search & Discovery* de Shopify y activa filtros por precio, disponibilidad y tipo de producto.
11. **Dominio:** compra o conecta un dominio en *Configuración → Dominios*.

## Parte 2. Conectar DSers

1. En la Shopify App Store busca **DSers - AliExpress Dropshipping** e instálala. Tiene plan gratuito; revisa los precios actuales de los planes de pago en su web.
2. Dentro de DSers, **vincula tu cuenta de AliExpress** (crea una si no tienes). DSers usa esa cuenta para hacer los pedidos a los proveedores.
3. **Importa productos:**
   - Desde *Find Suppliers* dentro de DSers, o
   - con la extensión de Chrome de DSers: abres un producto en AliExpress y pulsas *Import*.
4. En la **Import List**, antes de publicar cada producto:
   - Reescribe el título en español, corto y claro ("Taza de cerámica 350 ml", no el título largo de AliExpress).
   - Borra de la descripción cualquier mención a AliExpress, marcas o precios en otra moneda.
   - Quita las fotos con texto en chino o marcas de agua; deja 4 a 6 fotos limpias. La primera foto es la que se ve en la tarjeta y la segunda aparece al pasar el ratón.
   - Renombra las variantes (Color, Talla) en español.
   - Añade la etiqueta de la colección (`cocina`, `viaje`...) y pulsa *Push to Shopify*.
5. **Reglas de precio** (*Settings → Pricing Rule*): activa la regla para que DSers calcule el precio de venta. Un punto de partida común es multiplicar el costo (producto + envío) por 2,5 a 3 y usar un precio comparativo un 25 a 30% mayor para mostrar el descuento. Revisa que el margen cubra comisiones de pago y publicidad.
6. **Método de envío** (*Settings → Shipping*): elige un método con seguimiento (por ejemplo AliExpress Standard Shipping) como predeterminado para tu país. Ajusta los días de entrega del tema para que coincidan.
7. **Sincronización** (*Settings → Synchronization*): activa la sincronización automática de stock y precio, y la de número de seguimiento. Así Shopify envía al cliente el correo con el seguimiento sin que lo hagas a mano.
8. **Mapeo de variantes:** si un proveedor se queda sin stock, en *Mapping* puedes asignar otro proveedor a la misma variante sin rehacer el producto.

## Parte 3. Flujo de un pedido

1. El cliente paga en tu tienda. El dinero entra a tu cuenta de Shopify.
2. El pedido aparece en DSers, en *Open Orders → Awaiting order*.
3. Revisa la dirección y pulsa *Order* (o selecciona varios para hacerlos en bloque). DSers crea el pedido en AliExpress y lo pagas con tu método guardado.
4. Cuando el proveedor envía, DSers recibe el número de seguimiento y lo pasa a Shopify, que avisa al cliente por correo.
5. El cliente puede seguir el paquete desde la página **Rastrear pedido** del tema (abre 17TRACK con su número).

## Antes de abrir la tienda

- [ ] Haz un pedido de prueba con *Bogus Gateway* o con un pago real que luego reembolses.
- [ ] Pide muestras de tus productos principales para comprobar calidad y plazos reales.
- [ ] Revisa en el móvil: portada, colección, ficha de producto, carrito y checkout.
- [ ] Comprueba que no quedan precios de ejemplo ni textos de prueba.
- [ ] Revisa que las políticas y la página de envíos digan los mismos plazos que la ficha de producto.
- [ ] Desactiva la contraseña de la tienda (*Preferencias → Protección con contraseña*).

## Qué hace el tema por la conversión

- **Fecha estimada de entrega** en cada producto, calculada en días hábiles desde hoy.
- **Precio tachado y % de descuento** automáticos cuando el producto tiene precio comparativo (DSers lo rellena con la regla de precios).
- **Barra de envío gratis** en el carrito con lo que falta para llegar al mínimo.
- **Botón fijo de compra** en móvil al bajar por la ficha.
- **Íconos de confianza** (pago cifrado, devoluciones, seguimiento) junto al botón de compra.
- **Añadir al carrito sin recargar** con aviso y contador.
- **Productos relacionados** con las recomendaciones de Shopify.
- **Datos estructurados** de producto (precio, stock) para Google.
- Página de **rastreo de pedido**, **formulario de contacto** con número de pedido y **boletín** con descuento.

## Pendiente de tu parte

- El nombre **Hallazgo** es una propuesta: comprueba que el dominio y las redes estén libres y que no esté registrado como marca en tu país.
- Las fotos de la vista previa son renders 3D de muestra. En la tienda real se usan las fotos de los productos que importes con DSers.
- Los precios de la vista previa son ejemplos.
- El correo de contacto del pie de página se configura en *Personalizar → Pie de página*.
