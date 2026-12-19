// Guión y láminas. Cada lámina: p=página del libro, u=unidad, t=título, v=visual,
// b=bloques narrados [tipo, texto en pantalla, narración, índices que se resaltan en el visual]
// tipos: i=idea, d=dato clave, e=error común, a=aplicación práctica
const UNITS=["Introducción","Comprender el intercambio internacional","Preparar el acuerdo comercial","Documentar y asegurar el intercambio","Llevar mercancías al mercado de destino","Preparar y ejecutar una salida internacional","Diseñar el recorrido físico de la carga","Medir, prevenir y resolver"];
const DECK=[
{p:1,u:0,t:"Comercio exterior: importaciones, exportaciones y logística internacional",v:{k:"hero"},b:[
["i","Edición Venezuela","Bienvenido a Comercio Exterior, edición Venezuela: importaciones, exportaciones y logística internacional. Un recorrido basado en la guía del ingeniero Alex Apfata, de AprendIA."],
["i","Siete unidades, de principio a fin","Vamos a seguir una mercancía de principio a fin: desde que se elige el mercado hasta que se entrega y se cobra. Son siete unidades. Puedes pausar, retroceder o saltar a la que necesites."]]},
{p:2,u:0,t:"Antes de empezar: alcance educativo",v:{k:"grid",n:[["book","Material educativo"],["scale","No es asesoría legal"],["customs","Verifica la norma vigente"],["shield","Sin aval oficial"]]},b:[
["i","Es material para aprender, no una instrucción para operar","Una aclaratoria importante. Este es un material educativo independiente, sin aval de ninguna institución oficial. Los casos y los cálculos son ejemplos para aprender.",[0,3]],
["d","Las normas cambian: confirma antes de operar","Los tributos, requisitos y procedimientos pueden cambiar. Antes de una operación real, revisa la Ley Orgánica de Aduanas, el Arancel vigente y las disposiciones del SENIAT, y busca asesoría especializada.",[1,2]]]},
{p:3,u:0,t:"Del mercado de origen al destino internacional",v:{k:"flow",n:[["shop","Origen"],["hands","Negociación"],["docs","Documentos y pagos"],["customs","Importar y exportar"],["ship","Transporte"],["shield","Riesgos y control"]]},b:[
["i","Una operación empieza mucho antes del puerto","Una operación de comercio exterior comienza mucho antes de que la carga llegue al puerto, y sigue después de la entrega. Elegir mercado, negociar, documentar, transportar y cobrar son decisiones conectadas."],
["i","Siete unidades que siguen ese mismo recorrido","Primero verás los fundamentos. Luego, la negociación y los documentos. Después, cómo se importa y cómo se exporta en Venezuela. Y al final, la logística y el control de riesgos."],
["d","No promete ganancias: enseña un método","Aquí no hay promesas de rentabilidad. Lo que te llevas es un método para analizar una operación y reconocer qué debes verificar antes de comprometer dinero."]]},
{p:6,u:0,t:"Cómo aprender con mapas, fichas y casos",v:{k:"grid",n:[["pin","Ubica el tema en el mapa"],["bulb","Dato clave"],["warn","Error común"],["check","Aplicación práctica"]]},b:[
["i","Primero el mapa, después la ficha","Comienza por el mapa de cada unidad. Pregúntate qué ocurre antes, qué se decide y qué resultado permite avanzar.",[0]],
["i","Cada tema trae tres apoyos","En cada tema encontrarás un dato clave para recordar, un error común que conviene evitar y una aplicación práctica para hacerlo tuyo.",[1,2,3]],
["a","Cierra cada unidad explicándola con tus palabras","Al terminar una unidad, explica el proceso sin ver el texto y dibuja su secuencia: quién actúa, con qué documento, a qué costo y con qué riesgo."]]},

{p:7,u:1,t:"Comprender el intercambio internacional",v:{k:"unit",a:"plane"},b:[
["i","Unidad 1","Unidad uno. Comprender el intercambio internacional. Aquí están las bases: qué es importar y exportar, quiénes participan y qué reglas encuentra una mercancía al cruzar una frontera."]]},
{p:8,u:1,t:"Comercio exterior y comercio internacional",v:{k:"nest",o:"Comercio internacional",os:"Todos los países",i:"Comercio exterior",is:"Un país"},b:[
["i","Exterior: la mirada de un país","El comercio exterior son las compras y ventas de un país con los demás. Se analiza desde su propia frontera y con su propia normativa.",[1]],
["i","Internacional: la mirada del mundo entero","El comercio internacional es el conjunto de intercambios entre todos los países. La mirada es global y multilateral.",[0]],
["d","Uno está contenido en el otro","Toda operación de comercio exterior forma parte del comercio internacional, pero no al revés."],
["e","Usar los dos términos como sinónimos","Por eso no son sinónimos: uno mira desde un país; el otro, desde el sistema completo."],
["a","Tres productos que salen, tres que entran","Haz la prueba. Anota tres productos que tu país exporta y tres que importa, e identifica a dónde van y de dónde llegan."]]},
{p:9,u:1,t:"Importación y exportación: dos recorridos conectados",v:{k:"flow",n:[["farm","Finca"],["box","Preparación"],["customs","Aduana de salida"],["ship","Transporte"],["customs","Aduana de destino"],["coins","Tributos"],["shop","Tienda"]]},b:[
["i","Importar es ingresar; exportar es enviar","Importar es ingresar mercancías a un territorio aduanero. Exportar es enviarlas fuera de él."],
["i","Vendedor y comprador trabajan en espejo","El vendedor prepara la carga, la declara en la aduana de salida y la entrega al transporte. El comprador la recibe, la declara en destino, paga tributos y la retira."],
["d","Un solo flujo, dos trámites","La exportación del vendedor es, al mismo tiempo, la importación del comprador. Es un solo flujo con dos trámites.",[2,4]],
["e","La salida autorizada no autoriza la entrada","El error es creer que el despacho de salida también autoriza el ingreso. Cada país exige su propia declaración.",[4]],
["a","Ordena la ruta del café","Dibuja dos columnas, origen y destino, y ordena los pasos de una venta de café desde la finca hasta la tienda."]]},
{p:10,u:1,t:"Actores y responsabilidades de una operación",v:{k:"grid",n:[["factory","Exportador"],["shop","Importador"],["person","Agente de aduana"],["truck","Transportista"],["shield","Aseguradora"],["bank","Banco"],["customs","Aduana"]]},b:[
["i","Las partes comerciales negocian","En el centro están el exportador y el importador. Ellos negocian precio, calidad y plazos, y deciden quién asume los costos y riesgos en cada tramo.",[0,1]],
["i","Las partes de apoyo hacen que se mueva","Alrededor están las partes de apoyo. El agente declara, el transportista traslada, la aseguradora cubre, el banco procesa los pagos y la aduana fiscaliza.",[2,3,4,5,6]],
["d","El Incoterm marca el punto de traspaso","El Incoterm pactado define en qué punto pasan los costos y los riesgos del vendedor al comprador.",[0,1]],
["e","El transportista no responde por todo","No supongas que el transportista paga cualquier daño. Su responsabilidad tiene límites legales y contractuales.",[3]],
["a","Asigna cada tarea a un actor","En una exportación de textiles, decide quién embala, quién declara, quién transporta, quién asegura y quién paga."]]},
{p:11,u:1,t:"La cadena internacional de suministro",v:{k:"flow",n:[["factory","Proveedor"],["gear","Producción"],["house","Acopio"],["truck","Transporte"],["crane","Puerto"],["ship","Travesía"],["customs","Aduana"],["shop","Entrega"]]},b:[
["i","Una red de mercancía, información y dinero","La cadena de suministro mueve tres cosas a la vez, desde el proveedor hasta el cliente final: mercancía, información y dinero."],
["i","Tres flujos coordinados","El flujo físico lleva la carga. El documental lleva permisos y facturas. Y el financiero lleva los pagos y las garantías."],
["d","Un retraso desplaza todo lo que sigue","El tiempo total es la suma de todos los tramos. Si un eslabón se atrasa, empuja a los siguientes.",[5,6,7]],
["e","Planificar solo el flete marítimo","Muchos calculan solo el viaje en barco y olvidan las inspecciones, los trámites y el transporte interno en destino.",[6,7]],
["a","Suma los días de cada tramo","Para estimar el plazo real, suma producción, traslado al puerto, travesía, despacho y entrega."]]},
{p:12,u:1,t:"Barreras arancelarias y no arancelarias",v:{k:"calc",r:[["Valor en aduana",10000,""],["Tasa ad valorem",6,"%"],["Arancel a pagar",600,"",1]]},b:[
["i","Arancelarias: derechos de aduana","Los países regulan el ingreso de mercancías de dos maneras. La primera es el arancel, que puede ser un porcentaje del valor o un monto fijo por unidad."],
["i","No arancelarias: requisitos","La segunda son requisitos que no son impuestos: cuotas, licencias, normas técnicas, requisitos sanitarios y reglas de etiquetado."],
["d","Arancel ad valorem = valor en aduana × tasa","El cálculo es directo: valor en aduana por la tasa. Con un valor de 10 000 y una tasa del 6 %, el derecho es 600.",[2]],
["e","Pagar el arancel no basta","El error es calcular solo el arancel y olvidar un permiso sanitario o técnico que puede impedir el ingreso."],
["a","Revisa tasa y requisitos antes de cotizar","Así que, antes de cotizar, revisa las dos cosas: la tasa y los requisitos técnicos en el país de destino."]]},
{p:13,u:1,t:"Acuerdos comerciales y preferencias arancelarias",v:{k:"flow",n:[["box","Cumple la regla de origen"],["cert","Certificado de origen"],["customs","Control en aduana"],["percent","Arancel preferencial"]]},b:[
["i","Países que se rebajan aranceles entre sí","Un acuerdo comercial reduce o elimina aranceles entre los países firmantes. Hay grados: zona de libre comercio, unión aduanera y mercado común."],
["i","La preferencia se demuestra","La rebaja no es automática. La mercancía debe cumplir las reglas de origen y probarlo con un certificado o una declaración.",[0,1]],
["d","Sin prueba de origen, arancel general","Sin una prueba válida se paga el arancel general, aunque exista un acuerdo vigente.",[1]],
["e","Fabricado allí no siempre significa originario","No todo lo fabricado en un país firmante califica. Tiene que cumplir la regla específica de su producto.",[0]],
["a","Calcula cuánto te ahorras","Compara el arancel general con el preferencial de un producto y calcula el ahorro sobre su valor en aduana.",[3]]]},
{p:14,u:1,t:"Mapa completo de una compraventa internacional",v:{k:"flow",n:[["hands","Contrato"],["boxes","Producción y embalaje"],["customs","Despacho en origen"],["ship","Embarque"],["crane","Arribo"],["customs","Aduana de destino"],["coins","Tributos y liberación"],["house","Almacén"]]},b:[
["i","Del contrato al embarque","Juntemos todo en un mapa. Primero se pactan el Incoterm y el medio de pago. Luego se produce, se embala, se despacha y se carga en origen.",[0,1,2,3]],
["i","Del arribo a la entrega","Después llega la carga, se declara en destino, se pagan los tributos, se libera y se lleva al almacén.",[4,5,6,7]],
["d","Cuatro documentos base","Los documentos base son cuatro: la factura comercial, la lista de empaque, el documento de transporte y el de origen."],
["e","Embarcar sin cotejar","Embarcar sin comparar la factura con el documento de transporte es un riesgo: cualquier diferencia puede retener la carga.",[3]],
["a","Línea de tiempo de ocho pasos","Elabora tu propia línea de tiempo con estos ocho pasos y marca qué actor y qué documento intervienen en cada uno."]]},

{p:15,u:2,t:"Preparar el acuerdo comercial",v:{k:"unit",a:"hands"},b:[
["i","Unidad 2","Unidad dos. Preparar el acuerdo comercial. Aprenderás a elegir producto y mercado, evaluar a tu contraparte, negociar, firmar y escoger el Incoterm correcto."]]},
{p:16,u:2,t:"Selección del producto y del mercado objetivo",v:{k:"score",c:["Demanda","Crecimiento","Arancel","Logística","Requisitos"],r:[["Mercado A",[4,3,2,4,3]],["Mercado B",[3,4,5,4,4]],["Mercado C",[5,3,1,2,3]]],w:1,s:"Puntajes de ejemplo"},b:[
["i","Primero, la subpartida del producto","Exportar con éxito empieza por decidir con datos. Primero, identifica la subpartida de tu producto en el Sistema Armonizado. Con ella buscas aranceles, estadísticas y requisitos."],
["i","Después, compara mercados","Luego compara los mercados: demanda importada, crecimiento, arancel, acceso logístico y requisitos técnicos. Prioriza dos o tres."],
["d","El mercado más grande no siempre rinde más","Un mercado grande con arancel alto puede rendir menos que uno pequeño con un acuerdo comercial vigente.",[1]],
["e","Elegir por cercanía o por simpatía","Evita elegir el destino solo porque queda cerca o te gusta, sin revisar cifras de importación ni barreras sanitarias."],
["a","Arma tu matriz de decisión","Arma una matriz con cinco mercados en filas y cinco criterios ponderados en columnas. Elige el de mayor puntaje.",[1]]]},
{p:17,u:2,t:"Búsqueda y evaluación de proveedores y compradores",v:{k:"score",c:["Precio","Calidad","Plazo","Comunic.","Solvencia"],r:[["Candidato 1",[4,5,3,4,4]],["Candidato 2",[3,2,3,3,2]],["Candidato 3",[5,4,4,5,4]]],w:2,s:"Puntajes de ejemplo"},b:[
["i","Dónde buscar","Una contraparte confiable reduce riesgos desde el principio. Búscala en ferias internacionales, directorios sectoriales, cámaras de comercio, misiones comerciales y plataformas verificadas."],
["i","Cómo evaluar","Verifica su registro legal, su antigüedad, sus referencias bancarias y comerciales, su capacidad productiva y que sus certificaciones estén vigentes."],
["d","Muestra o auditoría antes del volumen","Antes del primer pedido grande, pide siempre una muestra o una auditoría de fábrica."],
["e","Una web bonita no prueba solvencia","Una página profesional o un perfil verificado no bastan como única prueba de solvencia."],
["a","Califica del 1 al 5 y descarta bajo 3","Califica a tres candidatos del 1 al 5 en precio, calidad, plazo, comunicación y solvencia. Descarta a quien promedie menos de 3.",[1]]]},
{p:18,u:2,t:"Negociación: cantidades, calidad, plazos y condiciones",v:{k:"grid",n:[["boxes","Cantidad y tolerancia"],["check","Calidad e inspección"],["cal","Fecha de embarque"],["pin","Incoterm con lugar"],["coins","Medio de pago y moneda"],["docs","Documentos a entregar"]]},b:[
["i","Negociar es más que discutir el precio","Negociar es dejar por escrito cada variable de la operación, no solo el precio unitario."],
["i","Cantidad y calidad","En cantidad y calidad, define la unidad de medida, la tolerancia, las especificaciones técnicas y cómo se va a inspeccionar.",[0,1]],
["i","Plazos y condiciones","En plazos y condiciones, fija la fecha de embarque, el Incoterm con su lugar, el pago, la moneda, el embalaje y los documentos.",[2,3,4,5]],
["d","Toda concesión lleva contrapartida","Nunca cedas gratis. Más volumen, a cambio de mejor precio o de más plazo para pagar."],
["e","Cerrar el precio sin aclarar el Incoterm","El mismo número puede incluir o no el flete y el seguro. Por eso, un precio sin Incoterm no dice nada.",[3]],
["a","Objetivo, límite y plan B","Antes de sentarte a negociar, escribe tu precio objetivo, tu precio límite y tu mejor alternativa si no hay acuerdo."]]},
{p:19,u:2,t:"Contrato de compraventa y orden de compra",v:{k:"check",c:["Orden","Proforma"],r:["Cantidades","Precio","Incoterm","Fecha de embarque"],x:[]},b:[
["i","El contrato fija las reglas","El contrato fija las reglas generales: partes, mercancía, cantidad, precio, Incoterm, pago, entrega, ley aplicable y arbitraje."],
["i","La orden concreta cada pedido","La orden de compra aterriza cada pedido dentro de esas reglas. Se vuelve vinculante cuando el vendedor la acepta."],
["d","Convención de Viena de 1980","La Convención de Viena de 1980 rige estas ventas entre países parte, salvo que el contrato la excluya. Verifica si los dos países lo son."],
["e","Trabajar solo con correos y proforma","Operar solo con correos, sin pactar ley aplicable ni arbitraje, encarece cualquier reclamo."],
["a","Coteja la orden con la proforma","Revisa que la orden y la proforma coincidan en cantidades, precio, Incoterm y fecha de embarque.",[0,1,2,3]]]},
{p:20,u:2,t:"Mapa de los 11 Incoterms® 2020",v:{k:"terms"},b:[
["i","11 reglas que reparten tareas, costos y riesgos","Los Incoterms 2020, de la Cámara de Comercio Internacional, son once reglas que reparten tareas, costos y riesgos entre vendedor y comprador."],
["i","Siete para cualquier modo de transporte","Siete sirven para cualquier transporte: EXW, FCA, CPT, CIP, DAP, DPU y DDP. Funcionan por aire, por tierra, en multimodal y en contenedor.",[0]],
["i","Cuatro solo para mar y río","Cuatro son solo para vía marítima y fluvial: FAS, FOB, CFR y CIF. La entrega ocurre en el puerto de embarque.",[1]],
["d","De EXW, la mínima, a DDP, la máxima","La obligación del vendedor crece desde EXW, que es la mínima, hasta DDP, la máxima, que incluye los tributos de importación.",[0]],
["e","FOB o CIF para un contenedor entregado en terminal","Si entregas un contenedor en terminal, no uses FOB ni CIF. Para ese caso se recomienda FCA o CIP."],
["a","Escribe regla, lugar exacto y versión","Redacta la regla completa: por ejemplo, DAP, almacén del comprador, con su dirección, Incoterms 2020."]]},
{p:21,u:2,t:"Incoterms®: entrega, costos y transferencia del riesgo",v:{k:"lanes"},b:[
["i","Grupos E y F: el riesgo pasa temprano","Observa dónde pasa el riesgo. En los grupos E y F, el riesgo y el flete principal pasan juntos al comprador.",[0,1]],
["i","Grupo D: el vendedor llega hasta destino","En el grupo D, el vendedor asume ambas cosas hasta el destino.",[3]],
["i","Grupo C: dos puntos distintos","El grupo C es especial. El vendedor paga el flete hasta destino, pero el riesgo se transfiere en origen.",[2]],
["d","FOB, CFR y CIF: a bordo del buque","En FOB, CFR y CIF, el riesgo pasa cuando la mercancía queda a bordo en el puerto de embarque.",[1,2]],
["e","En CIF, el riesgo del viaje no es del vendedor","Muchos creen que en CIF el vendedor responde por daños en el viaje. Solo contrata el seguro; el riesgo ya es del comprador.",[2]],
["a","¿Se dañó en altamar bajo CFR?","Si la carga se daña en altamar bajo CFR, el comprador reclama a su aseguradora o al transportista, no al vendedor.",[2]]]},
{p:22,u:2,t:"Elegir el Incoterm® según la operación",v:{k:"pairs",n:[["box","Exportador novato","FCA"],["cont","Contenedor marítimo","FCA o CIP"],["shop","Comprador que quiere todo resuelto","DAP"],["ship","Carga a granel","FOB o CFR"]]},b:[
["i","Cuatro criterios para decidir","La regla adecuada depende del transporte, de quién puede despachar en cada aduana, del poder de negociación y del costo del flete."],
["i","Casos frecuentes","Algunos casos típicos. Exportador novato: FCA. Contenedor marítimo: FCA o CIP. Comprador que quiere todo resuelto: DAP. Y granel: FOB o CFR.",[0,1,2,3]],
["d","Cuidado con los extremos","Evita EXW si el comprador no puede hacer el despacho de exportación, y DDP si tú no puedes nacionalizar en destino."],
["e","Usar siempre el mismo por costumbre","No repitas siempre el mismo Incoterm por costumbre cuando cambian el transporte o el destino."],
["a","Carga aérea con agente propio","Si envías carga aérea y el cliente tiene su agente, ofrece FCA, aeropuerto de origen, Incoterms 2020.",[0]]]},

{p:23,u:3,t:"Documentar y asegurar el intercambio",v:{k:"unit",a:"docs"},b:[
["i","Unidad 3","Unidad tres. Documentar y asegurar el intercambio. Vamos a revisar los papeles que acompañan la carga y los medios de pago que protegen a cada parte."]]},
{p:24,u:3,t:"El expediente documental de una operación",v:{k:"check",c:["Factura","Empaque","Transporte","Origen","Póliza"],r:["Descripción","Cantidades","Pesos","Marcas"],x:[[0,2]]},b:[
["i","Todos los papeles, una sola historia","El expediente reúne el pedido, la factura, la lista de empaque, el documento de transporte, la prueba de origen, los certificados y la póliza. Y todos deben contar la misma historia."],
["i","Coherencia cruzada","Descripción, cantidades, pesos y marcas tienen que coincidir en todos. Una sola diferencia frena el despacho.",[0]],
["d","La factura comercial es la base","La factura comercial es el documento base. Los demás se redactan a partir de sus datos."],
["e","Corregir uno y olvidar los otros","El error típico es corregir un documento y no actualizar los demás.",[0]],
["a","Cruza los datos en una matriz","Arma una matriz como esta: datos en filas, documentos en columnas. Marca toda celda que no coincida.",[0]]]},
{p:25,u:3,t:"Factura proforma y factura comercial",v:{k:"duo",a:["doc","Proforma",["Es una oferta formal","Sirve para pedir créditos o permisos","No acredita la venta"]],b:["inv","Factura comercial",["Acredita la venta","Respalda el valor en aduana","Incluye moneda, Incoterm y origen"]]},b:[
["i","La proforma ofrece","La factura proforma es una oferta formal: cotiza precio, Incoterm, plazo y pago. Ayuda a abrir créditos o pedir permisos, pero no acredita la venta.",[0]],
["i","La comercial acredita","La factura comercial sí acredita la venta y respalda el valor en aduana. Describe la mercancía con precisión, con precio, moneda, Incoterm y origen.",[1]],
["d","Total = cantidad × precio unitario","El total es la cantidad por el precio unitario, y el Incoterm te dice qué costos incluye ese precio.",[1]],
["e","«Repuestos varios» no describe nada","Escribir algo genérico, como repuestos varios, impide clasificar y valorar la mercancía."],
["a","Compara proforma y factura","Verifica que precio, Incoterm y moneda sean idénticos a los de la proforma aceptada.",[0,1]]]},
{p:26,u:3,t:"Lista de empaque: bultos, pesos y dimensiones",v:{k:"box",d:["0,6 m","0,5 m","0,4 m"],r:[["Volumen","0,12 m³"],["Aéreo: 1 m³ = 167 kg","≈ 20 kg"]]},b:[
["i","Qué hay en cada bulto, sin abrirlo","La lista de empaque detalla qué contiene cada bulto: número, marcas, contenido, cantidad, peso neto, peso bruto y dimensiones."],
["i","Peso cobrable","El transportista cobra el mayor entre el peso real y el volumétrico. El volumen es largo por ancho por alto, en metros."],
["d","Las equivalencias usuales","En carga aérea suele aplicarse que 1 metro cúbico equivale a 167 kilos. En marítimo consolidado, a 1000 kilos."],
["e","Confundir neto con bruto","No sumes pesos netos como si fueran brutos, ni olvides el peso del palé y del embalaje."],
["a","Una caja ligera que paga 20 kg","Por ejemplo, una caja de 0,6 por 0,5 por 0,4 metros ocupa 0,12 metros cúbicos. Por aire equivale a unos 20 kilos cobrables.",[0,1]]]},
{p:27,u:3,t:"Documentos de transporte: marítimo, aéreo y terrestre",v:{k:"pairs",n:[["ship","Marítimo: B/L","Negociable"],["plane","Aéreo: AWB","No negociable"],["truck","Terrestre: CMR","No negociable"]]},b:[
["i","Cada modo emite su documento","Cada modo de transporte emite su documento. Prueba el contrato, acredita que se recibió la carga y, a veces, quién puede reclamarla."],
["i","B/L a la orden: un título negociable","En el mar está el conocimiento de embarque, o B/L. Cuando es a la orden, es negociable: quien lo posee endosado puede retirar la carga.",[0]],
["i","Aire y tierra: no negociables","La guía aérea y la carta de porte no son negociables. La carga se entrega al consignatario.",[1,2]],
["d","Un B/L limpio no tiene anotaciones","Un B/L limpio es el que no lleva anotaciones sobre daños en la carga o en el embalaje.",[0]],
["e","Consignar la guía aérea sin haber cobrado","Si consignas la guía aérea directo al comprador sin haber cobrado, recibirá la carga sin pagar.",[1]],
["a","Confirma los datos antes de embarcar","Antes de embarcar, confirma con el comprador el consignatario, a quién notificar, los puertos y el número de originales."]]},
{p:28,u:3,t:"Origen de la mercancía y pruebas de origen",v:{k:"calc",r:[["Valor FOB",100,""],["Materiales no originarios",40,""],["Contenido regional",60,"%",1]]},b:[
["i","El origen es donde se produjo","El origen indica dónde se produjo la mercancía. De eso depende si accede a las preferencias de un acuerdo."],
["i","Reglas y pruebas","Puede ser totalmente obtenida, o haber tenido una transformación sustancial. Se prueba con un certificado o con autocertificación, según cada acuerdo."],
["d","La fórmula del contenido regional","El contenido regional se calcula así: al valor FOB le restas los materiales no originarios, divides entre el FOB y multiplicas por 100."],
["e","Exportado no es lo mismo que originario","No todo producto exportado desde un país es originario de él. Hay que revisar la regla de su partida."],
["a","FOB 100 con 40 de insumos externos","Con un FOB de 100 y 40 de insumos no originarios, el contenido regional es 60 %. Compáralo con el umbral del acuerdo.",[0,1,2]]]},
{p:29,u:3,t:"Certificados técnicos, sanitarios y de conformidad",v:{k:"flow",n:[["search","Consulta el requisito"],["flask","Ensayo o inspección"],["cert","Certificado"],["ship","Embarque"],["customs","Ingreso"]]},b:[
["i","Sanitarios y fitosanitarios","Muchos productos solo ingresan si prueban que cumplen. Para alimentos, animales y plantas, la autoridad oficial de origen emite certificados sanitarios y fitosanitarios."],
["i","Técnicos y de conformidad","Para otros productos, se piden informes de ensayo o certificados de conformidad con la norma técnica del destino."],
["d","El requisito lo pone el país importador","El requisito lo fija el país importador. Consúltalo antes de producir o embarcar, no después.",[0]],
["e","Tramitarlo cuando la carga ya llegó","Si tramitas el certificado con la carga ya en destino, vienen el almacenaje, las demoras o el rechazo.",[2,4]],
["a","Pregúntale al comprador","Pide al comprador los requisitos de ingreso de tu partida y confirma que el emisor sea reconocido.",[0]]]},
{p:30,u:3,t:"Anticipo, cuenta abierta y cobranza documentaria",v:{k:"risk3",n:[["Anticipo","Comprador",8],["Cobranza documentaria","Compartido",55],["Cuenta abierta","Vendedor",92]]},b:[
["i","Cada medio de pago reparte el riesgo","Cada medio de pago reparte el riesgo. Con anticipo, el comprador paga antes y asume el riesgo. Con cuenta abierta paga después, y el riesgo es del vendedor.",[0,2]],
["i","Cobranza documentaria: el banco como puente","En la cobranza, el banco entrega los documentos contra pago, o contra aceptación de una letra. Pero no garantiza el pago.",[1]],
["d","Los bancos tramitan papeles","Los bancos solo tramitan documentos. No revisan la mercancía ni responden por el impago.",[1]],
["e","Aceptación con un comprador nuevo","Cuidado con entregar contra aceptación a un cliente nuevo: retira la carga y tú quedas sin garantía.",[1]],
["a","Empieza seguro, flexibiliza con historial","Con clientes nuevos, usa anticipo parcial y saldo contra documentos. Con un historial sólido, evalúa la cuenta abierta.",[0,1]]]},
{p:31,u:3,t:"Crédito documentario: participantes, flujo y discrepancias",v:{k:"flow",n:[["shop","El comprador solicita"],["bank","El banco emite"],["ship","El vendedor embarca"],["docs","Presenta documentos"],["coins","El banco paga"]]},b:[
["i","Un compromiso bancario de pago","El crédito documentario, o carta de crédito, es un compromiso del banco: paga si se presentan documentos que cumplen sus términos."],
["i","Cuatro participantes","Participan el ordenante, que es el comprador; el banco emisor; el banco avisador o confirmador; y el beneficiario, que es el vendedor.",[0,1,2]],
["d","Hasta 5 días hábiles para examinar","Los bancos examinan solo documentos, y tienen hasta 5 días hábiles bancarios para decidir si cumplen.",[3]],
["e","Una discrepancia permite negar el pago","Si un dato no coincide con la carta, esa discrepancia les permite negar el pago.",[3,4]],
["a","Léela completa apenas la recibas","Al recibir la carta, revisa las fechas de embarque y vencimiento, los documentos exigidos y el plazo de presentación."]]},

{p:32,u:4,t:"Llevar mercancías al mercado de destino",v:{k:"unit",a:"ship"},b:[
["i","Unidad 4","Unidad cuatro. Llevar mercancías al mercado de destino. Aquí recorrerás una importación completa en Venezuela, desde el plan inicial hasta el costo total, con un caso práctico de cierre."]]},
{p:33,u:4,t:"Plan de importación y cronograma de hitos",v:{k:"flow",n:[["docs","Proforma y contrato"],["coins","Pago"],["ship","Embarque"],["crane","Arribo"],["customs","Despacho y levante"],["truck","Transporte interno"],["house","Recepción"]]},b:[
["i","Tareas, responsables y fechas","Un plan de importación ordena tareas, responsables y fechas, desde la compra hasta la entrega en tu almacén."],
["i","Deja holgura donde suele haber demoras","Asigna un responsable por cada hito y suma días de holgura en el tránsito y en el despacho.",[2,4]],
["d","Los permisos previos van antes del embarque","Los permisos previos se tramitan antes de embarcar. Si faltan, la carga queda retenida en destino.",[2]],
["e","Prometer fecha contando solo el tránsito","No fijes la fecha de venta contando solo el viaje. Faltan documentos, inspecciones y almacenaje."],
["a","Planifica hacia atrás","Dibuja la línea de tiempo al revés: parte de la fecha en que necesitas la mercancía y retrocede.",[6]]]},
{p:34,u:4,t:"Clasificación arancelaria y Sistema Armonizado",v:{k:"code"},b:[
["i","Un código para cada mercancía","Clasificar es asignar a cada mercancía un código del Sistema Armonizado. De ese código dependen los tributos y los requisitos."],
["i","Seis dígitos comunes","Los primeros 2 dígitos son el capítulo. Con 4 tienes la partida, y con 6, la subpartida. Después, cada país añade sus propios dígitos.",[0,1,2]],
["d","21 secciones y 97 capítulos","El sistema lo administra la Organización Mundial de Aduanas y tiene 21 secciones y 97 capítulos."],
["e","Clasificar por el nombre comercial","No clasifiques por el nombre comercial ni por lo que diga el vendedor, sin analizar el material y la función."],
["a","Reúne la ficha técnica primero","Antes de buscar la subpartida, reúne ficha técnica, material, función y fotos del producto."]]},
{p:35,u:4,t:"Habilitación del importador y permisos en Venezuela",v:{k:"grid",n:[["id","RIF vigente"],["check","Habilitación ante el SENIAT"],["person","Agente de aduanas"],["cert","SENCAMER"],["flask","SACS"],["docs","Permisos según producto"]]},b:[
["i","RIF vigente y habilitación","Para importar en Venezuela se requiere RIF vigente y habilitación ante el SENIAT, salvo las excepciones previstas.",[0,1]],
["i","Quién hace qué","El SENIAT administra los registros y controla el despacho. El agente de aduanas autorizado actúa ante él.",[1,2]],
["d","Reglamentos técnicos y normas COVENIN","Verifica los reglamentos técnicos y las normas COVENIN exigibles para tu producto. Otras normas pueden ser voluntarias.",[3]],
["e","Embarcar sin los permisos","Muchos embarcan sin tener los permisos o certificados exigibles.",[5]],
["a","Consulta el Arancel antes de comprar","Busca el código arancelario en el Arancel de Aduanas de Venezuela antes de comprar, no después."]]},
{p:36,u:4,t:"Valoración aduanera: valor de transacción y ajustes",v:{k:"stack",n:[["Precio pagado o por pagar",52],["Comisiones de venta",10],["Envases",8],["Asistencias y moldes",12],["Cánones",8],["Transporte y seguro*",10]],f:"Valor en aduana",s:"*Según el país. Proporciones ilustrativas"},b:[
["i","Todo parte del valor de transacción","La base imponible se determina con el Acuerdo de Valoración de la OMC. Empieza por el valor de transacción: el precio realmente pagado o por pagar.",[0]],
["i","Los ajustes del artículo 8","A ese precio se le suman comisiones de venta, envases, asistencias, cánones y, según el país, transporte y seguro.",[1,2,3,4,5]],
["d","Hay otros cinco métodos, en orden","Si no se puede usar el valor de transacción, se aplican los otros cinco métodos en el orden que fija el Acuerdo."],
["e","Declarar solo lo que dice la factura","El error es declarar solo la factura y omitir pagos indirectos, cánones o moldes entregados al proveedor.",[3,4]],
["a","Revisa contrato y pagos","Revisa el contrato y los pagos: todo lo que se paga como condición de la venta integra el valor."]]},
{p:37,u:4,t:"Tributos y liquidación de una importación en Venezuela",v:{k:"calc",s:"Ejemplo con tasas supuestas, sin preferencia",r:[["Valor en aduana",100000,"Bs."],["Arancel 6 %",6000,"Bs."],["Tasa aduanera",800,"Bs."],["Base del IVA",106800,"Bs.",1],["IVA 16 %",17088,"Bs.",1]]},b:[
["i","Se liquida en la DUA, en bolívares","La importación definitiva liquida derechos arancelarios e IVA en la Declaración Única de Aduanas, la DUA, en bolívares."],
["i","Un ejemplo con números","Veamos un ejemplo con tasas supuestas. Valor en aduana: 100 000 bolívares. Arancel del 6 %: 6000. Tasa aduanera: 800.",[0,1,2]],
["d","El IVA se calcula sobre la suma","La base del IVA incluye arancel, tasas y demás conceptos legales: 106 800 bolívares. El 16 % de esa base da 17 088.",[3,4]],
["e","No hay una tasa única","Muchos creen que toda mercancía paga la misma tasa arancelaria. No es así: depende de su clasificación y su origen.",[1]],
["a","Consulta la tasa real","Consulta el Arancel de Aduanas de Venezuela y las preferencias por origen que puedan aplicarte."]]},
{p:38,u:4,t:"Despacho de importación y levante en Venezuela",v:{k:"flow",n:[["docs","DUA y soportes"],["coins","Pago"],["search","Selección y verificación"],["check","Levante"],["truck","Retiro"]]},b:[
["i","Declarar el régimen","El despacho permite retirar la mercancía tras cumplir pagos, permisos y controles. Se declara si la importación es definitiva o temporal, y se transmite la DUA con sus soportes.",[0,1]],
["i","Selección y verificación","La aduana determina si la mercancía se libera o pasa a reconocimiento físico y documental.",[2]],
["d","Sin impedimentos, hay retiro","El retiro exige requisitos cumplidos y que no haya impedimentos aduaneros.",[3,4]],
["e","Pagar la DUA no es tener el levante","Muchos confunden pagar la DUA con estar autorizados para retirar. Son dos cosas distintas.",[1,3]],
["a","Ten los papeles listos antes del arribo","Prepara factura, transporte, valoración y permisos antes del arribo, y verifica los plazos de abandono."]]},
{p:39,u:4,t:"Costo total de importación: construir una hoja de cálculo",v:{k:"stack",n:[["Valor en origen",50],["Flete",16],["Seguro",4],["Tributos no recuperables",10],["Agente y almacenaje",8],["Transporte interno",7],["Financiación",5]],f:"Costo total",s:"Proporciones ilustrativas"},b:[
["i","Todo lo que pagas hasta tenerla en tu almacén","El costo total suma todo lo que se paga hasta tener la mercancía disponible: origen, flete, seguro, tributos no recuperables, agente, almacenaje, transporte interno y financiación."],
["i","El costo unitario real","Divide ese total entre las unidades útiles que recibiste, no entre las que pediste. Sobre ese costo fijas tu margen."],
["d","El crédito fiscal no es costo, pero sí caja","Los impuestos que recuperas como crédito fiscal no forman parte del costo, aunque sí afectan tu caja.",[3]],
["e","Mezclar monedas","No uses el tipo de cambio de la factura en lugar del cambio del pago, ni mezcles monedas en una columna."],
["a","Cinco columnas para tu hoja","Arma la hoja con concepto, moneda, tipo de cambio, monto convertido y porcentaje sobre el total."]]},
{p:40,u:4,t:"Caso práctico: importar un lote de herramientas",v:{k:"flow",n:[["factory","Proveedor en Asia"],["drill","Taladros y llaves"],["ship","FOB, por mar"],["crane","Puerto de destino"],["customs","Despacho"],["house","Empresa"]]},b:[
["i","Taladros y llaves desde Asia","Llevemos todo a un caso. Una empresa importa taladros y llaves desde Asia, con Incoterm FOB y transporte marítimo."],
["i","Los pasos","Clasifica cada herramienta, revisa requisitos técnicos, contrata flete y seguro, valora y liquida tributos. Luego compara tu costo unitario con el de un proveedor local."],
["d","Dos productos, dos subpartidas","El taladro eléctrico y la llave manual se clasifican distinto: partida 84.67 y partida 82.04. Liquídalos en líneas separadas.",[1]],
["e","Repartir el flete por unidades","No prorratees el flete por unidades cuando los productos tienen pesos muy distintos: distorsiona el costo de cada uno.",[2]],
["a","Prepara el expediente del lote","Arma el cronograma, la hoja de costo y una lista de verificación documental para este lote."]]},

{p:41,u:5,t:"Preparar y ejecutar una salida internacional",v:{k:"unit",a:"truck"},b:[
["i","Unidad 5","Unidad cinco. Preparar y ejecutar una salida internacional. Ahora nos toca vender hacia afuera: desde el diagnóstico de la empresa hasta el cobro."]]},
{p:42,u:5,t:"Capacidad exportadora y preparación de la empresa",v:{k:"gauge",n:[["Producción",4],["Finanzas",3],["Calidad",4],["Talento",2]],s:"Puntajes de ejemplo"},b:[
["i","Diagnóstico interno","Antes de exportar, pregúntate si puedes producir, financiar y sostener envíos con calidad constante. Revisa capacidad libre, liquidez, personal y gestión de calidad."],
["i","Plan de exportación","Con eso, define producto, mercado, metas, presupuesto y responsables. Sin plan, cada pedido se improvisa."],
["d","El comprador evalúa continuidad","El comprador valora la continuidad: volumen, plazos y calidad estables en cada lote."],
["e","Aceptar un pedido que no puedes cumplir","No aceptes un pedido grande sin verificar si tu planta puede cumplirlo a tiempo.",[0]],
["a","Autodiagnóstico del 1 al 5","Puntúa del 1 al 5 tu producción, finanzas, calidad y talento. Lo más bajo es lo primero que debes reforzar.",[3]]]},
{p:43,u:5,t:"Requisitos de acceso al mercado de destino",v:{k:"doc",h:"Ficha de mercado",f:["Mercado de destino","Subpartida","Arancel aplicado","Preferencia por acuerdo","Requisitos técnicos"]},b:[
["i","Barreras arancelarias","Cada mercado pone sus condiciones. Ubica la subpartida y consulta el arancel del destino y las preferencias por acuerdos.",[1,2,3]],
["i","Barreras no arancelarias","Revisa también normas técnicas, registros sanitarios, cuotas, licencias y reglas de origen.",[4]],
["d","Los seis dígitos son universales","La subpartida a 6 dígitos es la misma en todos los países que aplican el Sistema Armonizado.",[1]],
["e","Enterarse del registro al llegar","Consultar solo el arancel, y descubrir en destino que hacía falta un registro sanitario, sale caro.",[4]],
["a","Una ficha por mercado","Arma una ficha como esta para cada mercado, y complétala antes de cotizar."]]},
{p:44,u:5,t:"Adaptación del producto, envase y etiquetado",v:{k:"check",c:["Tu etiqueta","Destino"],r:["Idioma oficial","Contenido neto","Ingredientes","Origen","Lote","Datos del importador"],x:[[0,0],[4,0],[5,0]]},b:[
["i","El envase vende, el embalaje resiste","El producto, el envase y la etiqueta se ajustan al destino. El envase protege y vende; el embalaje resiste transporte, humedad y apilamiento."],
["i","Qué lleva la etiqueta","La etiqueta incluye idioma oficial, contenido neto, ingredientes, origen, lote y datos del importador, según la norma local."],
["d","Madera con sello NIMF 15","Los embalajes de madera requieren tratamiento y sello NIMF 15 en la mayoría de los países."],
["e","Traducir no es adaptar","Traducir la etiqueta y omitir unidades de medida o advertencias exigidas sigue siendo incumplir.",[0]],
["a","Marca lo que te falta","Compara tu etiqueta con la norma del destino y marca cada dato faltante.",[0,4,5]]]},
{p:45,u:5,t:"Propuesta comercial de exportación y estructura de costos",v:{k:"stack",n:[["Precio EXW",70],["Transporte al puerto",12],["Despacho",10],["Carga a bordo",8]],f:"Precio FOB",s:"Proporciones ilustrativas"},b:[
["i","Parte del costo real","La cotización parte del costo real y suma cada gasto hasta el Incoterm acordado: producción, envase, embalaje, documentos, transporte interno, despacho y margen."],
["i","Qué debe decir la oferta","La oferta precisa producto, cantidad, precio, Incoterm con su lugar, plazo de entrega, forma de pago y validez."],
["d","FOB = EXW + transporte + despacho y carga","El precio FOB es el precio EXW, más el transporte al puerto, más los gastos de despacho y la carga a bordo.",[0,1,2,3]],
["e","Cotizar CIF sin flete ni seguro","Si cotizas CIF, incluye el flete y el seguro internacionales. Olvidarlos se come tu margen."],
["a","Calcula tu precio FOB","Toma un producto, suma cada costo y aplica el margen que deseas."]]},
{p:46,u:5,t:"Habilitación del exportador y certificaciones en Venezuela",v:{k:"flow",n:[["id","RIF"],["check","Habilitación SENIAT"],["cert","Origen"],["leaf","Certificación sanitaria"]]},b:[
["i","Identificación ante el SENIAT","El exportador venezolano se identifica con su RIF y su habilitación ante el SENIAT. Los demás requisitos solo aplican a mercancías reguladas.",[0,1]],
["i","Origen y sanidad","La autoridad competente certifica el origen según el acuerdo. En lo sanitario, certifican el INSAI o el SACS, según el producto.",[2,3]],
["d","La prueba depende del tratado","La prueba de origen depende de cada tratado y sus reglas. Algunos admiten autocertificación.",[2]],
["e","No hay una ventanilla para todo","Muchos creen que todos los certificados se piden en una sola entidad."],
["a","El caso del mango","Si exportas mango, consulta los requisitos del destino y solicita el certificado fitosanitario al INSAI.",[3]]]},
{p:47,u:5,t:"Despacho de exportación y regularización en Venezuela",v:{k:"flow",n:[["box","Mercancía"],["docs","DUA y anexos"],["search","Selección"],["customs","Reconocimiento"],["ship","Salida efectiva"],["folder","Expediente"]]},b:[
["i","Declaración y control","La exportación definitiva se acredita con el despacho y con la salida efectiva. Transmites la DUA, y la selección automatizada decide si hay reconocimiento.",[1,2,3]],
["i","Salida y expediente","Conserva la DUA, la factura y la constancia de salida. Los plazos dependen del supuesto y la modalidad.",[4,5]],
["d","¿Hay trámites posteriores?","Verifica en la Ley Orgánica de Aduanas y su Reglamento si tu régimen exige algún trámite después de la salida."],
["e","Transmitir la DUA no es haber exportado","Una carga no queda exportada solo por pagar o transmitir la DUA. Tiene que salir.",[4]],
["a","Concilia lo declarado con lo que salió","Compara cantidades y documentos de transporte con la salida registrada."]]},
{p:48,u:5,t:"Seguimiento del envío, cobro y atención al comprador",v:{k:"flow",n:[["ship","Embarque"],["mail","Aviso y documentos"],["customs","Llegada"],["coins","Cobro"],["chat","Posventa"]]},b:[
["i","Rastrea e informa","Después del embarque el trabajo sigue. Rastrea la nave o el vuelo, comparte el aviso de embarque y envía los documentos según el medio de pago.",[0,1]],
["i","Cobra y cuida la relación","Verifica que llegue el pago, atiende reclamos con evidencias y pide opinión para el siguiente pedido.",[3,4]],
["d","Una discrepancia puede frenar el cobro","En una carta de crédito, cualquier discrepancia en los documentos puede retrasar o impedir el cobro.",[1,3]],
["e","Soltar el B/L original antes de cobrar","No entregues el conocimiento de embarque original antes de asegurar el pago.",[1]],
["a","Un tablero sencillo","Diseña un tablero con fecha de zarpe, arribo estimado, estado documental y fecha de cobro."]]},
{p:49,u:5,t:"Caso práctico: exportar un lote de textiles",v:{k:"flow",n:[["shirt","2 000 camisetas"],["tag","Etiquetado"],["inv","Cotización FOB"],["bank","Carta de crédito"],["customs","Despacho"],["cont","Contenedor"]]},b:[
["i","Preparación","Una pyme exporta 2000 camisetas de algodón. Primero confirma capacidad, valida el etiquetado en destino y define tallas, composición y cuidados.",[0,1]],
["i","Venta y envío","Luego cotiza FOB, acuerda carta de crédito, tramita el despacho y embarca en contenedor con lista de empaque detallada.",[2,3,4,5]],
["d","Qué exige una etiqueta textil","La etiqueta suele exigir composición de fibras, país de origen y símbolos de cuidado.",[1]],
["e","Omitir el porcentaje de fibras","Omitir el porcentaje de fibras puede provocar la retención del lote en destino.",[1]],
["a","Haz la lista de empaque","Elabórala con cajas, unidades por talla, peso bruto, peso neto y volumen.",[5]]]},

{p:50,u:6,t:"Diseñar el recorrido físico de la carga",v:{k:"unit",a:"cont"},b:[
["i","Unidad 6","Unidad seis. Diseñar el recorrido físico de la carga. Modos de transporte, contenedores, pesos, fechas de corte y terminales."]]},
{p:51,u:6,t:"Comparar transporte marítimo, aéreo, terrestre y multimodal",v:{k:"pairs",n:[["ship","Marítimo","Volumen"],["plane","Aéreo","Rapidez"],["truck","Terrestre","Puerta a puerta"],["link","Multimodal","Un contrato"]]},b:[
["i","Cada modo tiene su fuerte","El marítimo mueve grandes volúmenes al menor costo por unidad. El aéreo ofrece rapidez y seguridad. Y el terrestre, flexibilidad puerta a puerta.",[0,1,2]],
["i","Cuándo combinar","El multimodal enlaza dos o más modos bajo un solo contrato, con un único operador responsable de todo el trayecto.",[3]],
["d","Más del 80 % viaja por mar","Más del 80 % del volumen del comercio mundial viaja por mar.",[0]],
["e","Elegir solo por la tarifa","Un flete barato con tránsito largo puede dejarte sin inventario o vencer la carga.",[0]],
["a","Repuestos urgentes","Para repuestos urgentes, compara el costo aéreo con el de una línea detenida por falta de piezas.",[1]]]},
{p:52,u:6,t:"Transporte marítimo: servicios FCL y LCL",v:{k:"fcl"},b:[
["i","FCL: contenedor completo","FCL es contenedor completo: un solo embarcador lo usa todo. Conviene con volúmenes altos, porque hay menos manipulación y un tránsito más directo.",[0]],
["i","LCL: carga consolidada","LCL es carga consolidada: se agrupan varias cargas. Se cobra por peso o por volumen, lo que resulte mayor, y 1 tonelada equivale a 1 metro cúbico.",[1]],
["d","A partir de 15 m³, cotiza el FCL","Desde unos 15 metros cúbicos, conviene cotizar un contenedor de 20 pies completo.",[0]],
["e","Olvidar la desconsolidación","La carga LCL se desconsolida en destino, y eso suma días y manipulación.",[1]],
["a","2,4 toneladas y 3,1 m³","Con 2,4 toneladas y 3,1 metros cúbicos, el flete se calcula sobre 3,1 unidades de cobro: gana el volumen.",[1]]]},
{p:53,u:6,t:"Transporte aéreo: peso real, volumétrico y cobrable",v:{k:"box",d:["100 cm","80 cm","60 cm"],r:[["Peso real","40 kg"],["Volumétrico (÷ 6000)","80 kg"],["Peso cobrable","80 kg"]]},b:[
["i","Se paga por peso cobrable","En carga aérea se paga por peso cobrable: el mayor entre el peso real y el volumétrico."],
["i","Largo × ancho × alto ÷ 6000","El volumétrico se obtiene multiplicando largo, ancho y alto en centímetros, y dividiendo entre 6000. El resultado sale en kilos.",[1]],
["d","1 m³ equivale a 166,67 kg","Con ese factor, 1 metro cúbico equivale a 166,67 kilos. Por eso la carga liviana y voluminosa paga por espacio.",[1]],
["e","Medir sin embalaje ni palé","No midas sin el embalaje o sin el palé. El transportista mide la pieza tal como la entregas."],
["a","Pesa 40, paga 80","Una caja de 100 por 80 por 60 centímetros pesa 40 kilos, pero su volumétrico es 80. Se cobran 80, no 40.",[0,1,2]]]},
{p:54,u:6,t:"Transporte terrestre y conexiones multimodales",v:{k:"flow",n:[["factory","Planta"],["truck","Camión"],["crane","Terminal"],["ship","Buque"],["truck","Camión"],["house","Bodega del cliente"]]},b:[
["i","Camión y ferrocarril","El camión y el tren son el primer y el último tramo del envío. El camión da flexibilidad; el tren mueve grandes volúmenes en largas distancias a menor costo.",[1,4]],
["i","Un solo documento, un solo responsable","Un operador multimodal emite un solo documento y responde por todo el trayecto, aunque la carga cambie de vehículo."],
["d","La carta de porte","La carta de porte prueba el contrato terrestre y acompaña la carga hasta su destino.",[1]],
["e","No prever las esperas","No olvides las esperas en frontera, los controles y los horarios de la terminal.",[2]],
["a","Arma la ruta completa","Una exportación típica: camión de planta a terminal, buque al exterior y camión hasta la bodega del cliente."]]},
{p:55,u:6,t:"Embalaje, paletización y unitarización de la carga",v:{k:"pallet"},b:[
["i","Del embalaje al palé","Unitarizar es agrupar bultos en una unidad estable. El embalaje protege el producto; el palé agrupa las cajas y permite moverlas en una sola maniobra."],
["i","Medidas y estabilidad","Los palés frecuentes miden 1,20 por 0,80 metros y 1,20 por 1,00. Las cajas se fijan con film estirable, esquineros y zunchos.",[0]],
["d","Madera tratada y marcada","La madera de embalaje debe estar tratada y marcada según la norma NIMF 15.",[1]],
["e","Cajas que sobresalen del palé","Las cajas que sobresalen se golpean, se dañan y desperdician espacio en el contenedor."],
["a","Marca cada palé por dos lados","Marca cada palé con destino, número de bulto y pictogramas visibles, al menos por dos lados.",[2]]]},
{p:56,u:6,t:"Contenedores y cubicaje: aprovechar el espacio",v:{k:"cube"},b:[
["i","Volumen de referencia","Cubicar es calcular cuánto cabe en un contenedor sin pasarte de volumen ni de peso. Uno de 20 pies tiene unos 33 metros cúbicos; uno de 40, unos 67; y el high cube, unos 76.",[0,1,2]],
["i","Se carga hasta el primer límite","Se carga hasta el primer límite que se alcance. Las cargas densas llegan al peso máximo antes de llenar el espacio."],
["d","En la práctica se usa cerca del 85 %","Por huecos y estiba, en la práctica se aprovecha alrededor del 85 % del volumen interno."],
["e","Calcular solo con el volumen","No olvides la carga útil máxima ni los límites de peso en carretera."],
["a","10 y 21 palés en el piso","Con palés de 1,20 por 1,00, un contenedor de 20 pies admite 10 en el piso; uno de 40, 21.",[0,1]]]},
{p:57,u:6,t:"Cargas especiales: perecederas, peligrosas y sobredimensionadas",v:{k:"pairs",n:[["thermo","Perecederas","Refrigerado"],["flame","Peligrosas","Clase y n.º ONU"],["big","Sobredimensionadas","Flat rack u open top"]]},b:[
["i","Perecederas y peligrosas","Algunas cargas exigen controles extra. Las perecederas viajan refrigeradas, con cadena de frío. Las peligrosas se declaran por clase y número ONU.",[0,1]],
["i","Sobredimensionadas","Si exceden las medidas estándar, se usan contenedores flat rack u open top, o un buque de carga general.",[2]],
["d","Nueve clases de peligro","Las mercancías peligrosas se agrupan en 9 clases. Cada una exige etiquetas y embalajes homologados.",[1]],
["e","Baterías de litio como carga general","Declarar baterías de litio o aerosoles como carga general puede causar rechazo o sanciones.",[1]],
["a","Fruta fresca: tres controles","Para fruta fresca, fija temperatura, ventilación y registrador de datos antes de cargar.",[0]]]},
{p:58,u:6,t:"Reserva de transporte, rutas y fechas de corte",v:{k:"flow",n:[["customs","Despacho"],["boxes","Llenado"],["docs","Corte documental"],["clock","Corte físico"],["ship","Zarpe"]]},b:[
["i","La reserva asegura tu espacio","La reserva, o booking, asegura espacio en un buque o vuelo. Antes de confirmarla, compara servicio directo o con trasbordo, días de tránsito y frecuencia."],
["i","Dos fechas de corte","El corte documental es el último día para enviar datos. El corte físico es la hora límite para ingresar la carga a la terminal.",[2,3]],
["d","Sin VGM no se embarca","Sin el peso bruto verificado del contenedor, el VGM, declarado a tiempo, no se embarca.",[2]],
["e","Confundir el zarpe con el corte","No confundas la fecha de zarpe con la de corte. La carga debe estar en terminal días antes.",[3,4]],
["a","Cronograma hacia atrás","Planifica al revés: zarpe, corte físico, corte documental, llenado y despacho."]]},
{p:59,u:6,t:"Terminales, almacenes y entrega en destino",v:{k:"flow",n:[["ship","Arribo"],["crane","Terminal"],["house","Depósito temporal"],["customs","Levante"],["truck","Entrega al cliente"],["cont","Devolución del vacío"]]},b:[
["i","Terminales y depósitos","Al arribar, la carga se descarga y almacena en la terminal. Luego espera su despacho aduanero en el depósito temporal.",[0,1,2]],
["i","Entrega en destino","Con el levante se retira la carga, se lleva al almacén del cliente y se devuelve el contenedor vacío.",[3,4,5]],
["d","El tiempo libre se acaba","El tiempo libre es el plazo sin cargo para retirar la carga y devolver el vacío. Después corre la sobrestadía.",[5]],
["e","No coordinar la devolución del vacío","Retirar la carga sin coordinar la devolución acumula cargos por demora.",[5]],
["a","El mismo día del aviso","Cuando llegue el aviso de arribo, verifica ese mismo día el tiempo libre, los documentos y el turno de retiro.",[0]]]},

{p:60,u:7,t:"Medir, prevenir y resolver",v:{k:"unit",a:"shield"},b:[
["i","Unidad 7","Unidad siete, la última. Medir, prevenir y resolver. Aquí aprendes a anticipar riesgos, asegurar la carga, medir resultados y responder cuando algo sale mal."]]},
{p:61,u:7,t:"Matriz de riesgos comerciales, logísticos y financieros",v:{k:"risk"},b:[
["i","Tres familias de riesgo","Hay tres familias de riesgo. Comercial: impago o rechazo. Logístico: demora, daño o pérdida. Y financiero: tipo de cambio y costo del crédito."],
["i","Probabilidad × impacto","Califica probabilidad e impacto del 1 al 5, y multiplica. De 15 a 25 exige acción inmediata. De 1 a 6, basta vigilar.",[0]],
["d","Responsable, medida y fecha","Cada riesgo necesita un responsable, una medida de control y una fecha de revisión."],
["e","Llenarla una vez y olvidarla","Actualiza la matriz cuando cambien la ruta, el cliente o el tipo de cambio."],
["a","Impago: 3 × 5 = 15","Un riesgo de impago con probabilidad 3 e impacto 5 suma 15. Exige carta de crédito o pago anticipado.",[1]]]},
{p:62,u:7,t:"Seguro de carga: cobertura, exclusiones y reclamación",v:{k:"cover",n:[["Cláusula A","Todo riesgo, salvo exclusiones",100],["Cláusula B","Riesgos nombrados",60],["Cláusula C","La más limitada",32]]},b:[
["i","Tres niveles de cobertura","La cláusula A cubre todo riesgo, salvo exclusiones. La B y la C cubren solo riesgos nombrados, y la C es la más limitada.",[0,1,2]],
["i","Lo que normalmente no cubre","Suelen excluirse el embalaje insuficiente, el vicio propio, la demora y el desgaste normal. Guerra y huelgas requieren cláusulas adicionales."],
["d","CIF y CIP: al menos el 110 %","En CIF y CIP se exige asegurar, al menos, el valor del contrato más 10 %."],
["e","Retirar carga dañada sin dejar reserva","Si retiras la carga dañada sin dejar reservas por escrito al transportista, debilitas tu reclamo."],
["a","Reclama con pruebas y a tiempo","Reclama con póliza, factura, documento de transporte, fotos, informe de inspección y protesta dentro del plazo."]]},
{p:63,u:7,t:"Trazabilidad y coherencia de los datos documentales",v:{k:"check",c:["Factura","Empaque","Transporte","Origen"],r:["Descripción","Bultos","Pesos","Valor","Incoterm"],x:[[2,2]]},b:[
["i","Seguir cada dato sin contradicciones","La trazabilidad es poder seguir cada dato desde la orden de compra hasta la entrega, sin contradicciones."],
["i","Una fuente única","Toma los datos de un solo registro maestro y cópialos. No vuelvas a digitarlos en cada documento."],
["d","Un dato distinto puede costar caro","Una diferencia de peso o de bultos puede activar inspección física, multas o la retención de la carga.",[2]],
["e","Corregir solo la factura","Si corriges la factura, ajusta también el documento de transporte y el certificado de origen."],
["a","Cruza y marca en rojo","Antes de embarcar, cruza los datos clave en una tabla y marca en rojo toda celda que no coincida.",[2]]]},
{p:64,u:7,t:"Indicadores de tiempos, costos y cumplimiento de entregas",v:{k:"otif"},b:[
["i","Tiempo y costo","Los indicadores convierten la operación en números comparables. El lead time mide los días desde el pedido hasta la entrega. El costo logístico suma flete, seguro y gestión por unidad."],
["i","OTIF: a tiempo y completo","El OTIF mide si cumpliste lo prometido: entregas a tiempo y completas, entre el total de entregas, por 100."],
["d","Sin meta, el número no orienta","Fija una meta y una frecuencia de medición para cada indicador."],
["e","Puntual pero incompleta no cuenta","Una entrega puntual pero incompleta no se cuenta como cumplida. Debe cumplir las dos condiciones."],
["a","34 de 40 = 85 %","Si de 40 entregas, 34 llegaron a tiempo y completas, el OTIF es 85 %. Ahora analiza las 6 que fallaron.",[0]]]},
{p:65,u:7,t:"Gestión de demoras, daños y faltantes",v:{k:"flow",n:[["search","Revisa precintos y bultos"],["docs","Anota la reserva"],["cam","Fotos y evidencia"],["mail","Avisa a transportista y seguro"],["check","Inspección independiente"]]},b:[
["i","Al recibir la carga","Una incidencia bien documentada es la base para recuperar costos. Revisa precintos, bultos y embalaje, y anota toda anomalía antes de firmar.",[0,1]],
["i","Si hay daño","Toma fotos, conserva la carga, avisa al transportista y al seguro, y solicita una inspección independiente.",[2,3,4]],
["d","Tres días para el daño no aparente","Según las reglas de La Haya Visby, el daño que no se ve a simple vista debe avisarse por escrito dentro de los 3 días de la entrega.",[3]],
["e","Firmar «conforme» sin revisar","Si firmas conforme sin revisar, luego es difícil probar que el daño ocurrió en el tránsito.",[1]],
["a","Ante una demora, informa","Comunica al cliente la nueva fecha estimada, y registra la causa, los días perdidos y el costo extra."]]},
{p:66,u:7,t:"Listas de verificación antes, durante y después del envío",v:{k:"lists",n:[["Antes",["Contrato e Incoterm","Permisos","Embalaje","Seguro"]],["Durante",["Precinto","Hitos de tránsito","Aviso de llegada"]],["Después",["Entrega y costos","Cobro o pago","Archivo y lecciones"]]]},b:[
["i","Antes y durante","Las listas evitan olvidos que cuestan tiempo y dinero. Antes: contrato, Incoterm, permisos, embalaje y seguro. Durante: precinto, hitos de tránsito y avisos de llegada.",[0,1]],
["i","Después","Después: confirma la entrega, concilia documentos y costos, cobra o paga, archiva y registra las lecciones aprendidas.",[2]],
["d","Una lista sin dueño no se cumple","Cada punto debe tener un responsable y una casilla de verificado."],
["e","La misma lista para todo","Adapta la lista al producto, al modo de transporte y al destino."],
["a","Firma al cerrar cada etapa","Revísala con tu equipo antes del embarque, firma cada etapa al cerrarla y guarda la evidencia."]]},
{p:67,u:7,t:"Reto integrador: resolver una operación de principio a fin",v:{k:"flow",n:[["sack","18 t de café"],["inv","Oferta CIP"],["shield","Seguro cláusula A"],["docs","Documentos"],["ship","25 días de tránsito"],["warn","2 sacos rotos"],["coins","Pago a 60 días"]]},b:[
["i","El caso","Llegó el reto final. Exportas 18 toneladas de café en un contenedor de 20 pies, bajo CIP, con pago a 60 días y un tránsito de 25.",[0,1,4,6]],
["i","Tu tarea","Arma la matriz de riesgos, elige el seguro, cruza los documentos, prepara la lista de verificación y fija tus indicadores."],
["d","En CIP, cláusula A","Recuerda que en CIP debes contratar cobertura de cláusula A, por al menos el valor del contrato más 10 %.",[2]],
["e","Resolver cada paso por separado","No resuelvas cada paso aislado. Un cambio en peso o fecha debe actualizar todos los documentos.",[3]],
["a","Llegan 2 sacos rotos","Simula una incidencia: llegan 2 sacos rotos. Redacta la reserva, el aviso al seguro y el registro.",[5]]]},
{p:69,u:7,t:"Fuentes de consulta y autoridades nacionales",v:{k:"grid",n:[["book","ICC: Incoterms®"],["globe","OMC: marco del comercio"],["customs","OMA: Sistema Armonizado"],["ship","UNCTAD: transporte"],["id","SENIAT"],["bank","BCV"],["cert","SENCAMER"],["leaf","INSAI y SACS"]]},b:[
["i","Fuentes internacionales","Para profundizar, ve a las fuentes. La ICC publica las reglas Incoterms; la OMC, el marco del comercio; la OMA, los instrumentos aduaneros; y la UNCTAD, análisis sobre transporte.",[0,1,2,3]],
["i","Fuentes en Venezuela","En Venezuela, consulta la Ley Orgánica de Aduanas y su Reglamento, al SENIAT, el Arancel vigente, el régimen cambiario del BCV, y a SENCAMER, el INSAI o el SACS según tu producto.",[4,5,6,7]],
["d","Verifica vigencia y reformas","Lee las normas con sus reformas y disposiciones transitorias. Lo que hoy es válido puede cambiar."]]},
{p:71,u:7,t:"Comprende la operación, conecta cada etapa",v:{k:"fin"},b:[
["i","Has recorrido la operación completa","Con esto completaste el recorrido: del mercado de origen al destino internacional. Cada decisión, cada documento y cada costo están conectados."],
["a","Vuelve a la unidad que necesites","Repasa las unidades que necesites y consulta el glosario. Gracias por acompañarnos, y éxito en tu próxima operación."]]}
];
const GLOS=[
["Acuerdo comercial","Pacto entre países que fija condiciones para comerciar; puede rebajar aranceles."],
["Arancel","Derecho de aduana, casi siempre a la importación. Depende de la clasificación y del trato aplicable."],
["B/L (conocimiento de embarque)","Documento del transporte marítimo: acredita la carga recibida y prueba el contrato."],
["Barrera no arancelaria","Medida distinta al arancel que restringe o dificulta el comercio."],
["Cadena de suministro","Red de actores y recursos que abastece, produce y entrega un producto."],
["Clasificación arancelaria","Asignar a una mercancía su código según sus características."],
["Cobranza documentaria","Los bancos entregan documentos contra pago o aceptación, sin garantizar el cobro."],
["Crédito documentario","Compromiso de un banco de pagar si los documentos cumplen lo pactado."],
["Despacho aduanero","Trámites para someter la mercancía a un régimen aduanero."],
["DUA","Declaración Única de Aduanas: donde se declara el régimen y se liquidan tributos."],
["Factura comercial","Documento del vendedor con mercancía, precio y condiciones de la venta."],
["Factura proforma","Propuesta previa de venta; no reemplaza a la factura comercial."],
["FCL","Contratación de un contenedor completo, aunque no vaya lleno."],
["Incoterms®","Reglas de la ICC que reparten obligaciones, costos y riesgos. No regulan el pago ni la propiedad."],
["LCL","Carga que comparte contenedor con otras; se consolida y desconsolida."],
["Levante","Autorización de la aduana para disponer de la mercancía."],
["Lista de empaque","Detalle de bultos, cantidades, marcas, pesos y medidas."],
["Origen","País atribuido a un producto según reglas; puede no ser el país de embarque."],
["OTIF","Porcentaje de entregas a tiempo y completas."],
["Preferencia arancelaria","Rebaja o eliminación del arancel gracias a un acuerdo."],
["Sistema Armonizado","Nomenclatura de la OMA con códigos comunes de seis dígitos."],
["Transporte multimodal","Dos o más modos de transporte bajo un mismo contrato."],
["Valor en aduana","Valor sobre el que se aplican los derechos; no siempre es el de la factura."],
["VGM","Peso bruto verificado del contenedor, obligatorio para embarcar."],
["Zona franca","Área con régimen aduanero especial y facilidades tributarias."]
];
if(typeof module!=="undefined")module.exports={UNITS,DECK,GLOS};
