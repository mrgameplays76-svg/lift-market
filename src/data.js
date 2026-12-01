export const categories = ['Puertas','Electrónica','Tracción','Seguridad','Cabina','Sensores'];
export const initialProducts = [
 ['LM-001','Rodillo de puerta Ø 56 mm','Puertas','Compatible universal',24,'rodillo','Rodillo de guiado para mecanismos de puerta.','Diámetro 56 mm · eje 10 mm'],
 ['LM-002','Tarjeta de control de maniobra','Electrónica','Línea técnica',8,'tarjeta','Módulo electrónico para sistemas de control de ascensor.','24 V DC · conectores múltiples'],
 ['LM-003','Motor operador de puerta','Puertas','Línea técnica',3,'motor','Motor compacto para operadores de puertas automáticas.','24 V DC · 120 W'],
 ['LM-004','Barrera fotoeléctrica de puerta','Sensores','Compatible universal',12,'sensor','Conjunto emisor y receptor para detección de paso.','Alcance nominal 3 m · 24 V'],
 ['LM-005','Pulsador de cabina LED','Cabina','Compatible universal',38,'boton','Pulsador de acero inoxidable con iluminación LED.','Ø 32 mm · 24 V DC'],
 ['LM-006','Zapata de guiado de cabina','Tracción','Línea técnica',16,'zapata','Elemento de guiado para desplazamiento sobre riel.','Guía nominal 16 mm'],
 ['LM-007','Cerradura electromecánica','Seguridad','Línea técnica',4,'cerradura','Conjunto de enclavamiento de puerta de piso.','Contacto de seguridad · 24 V'],
 ['LM-008','Polea de desvío','Tracción','Compatible universal',0,'polea','Polea de desvío para conjuntos de tracción.','Ø 240 mm · 4 canales'],
 ['LM-009','Sensor magnético de nivelación','Sensores','Compatible universal',19,'sensor2','Sensor de posición para detección de nivel de piso.','24 V DC · salida digital'],
 ['LM-010','Fuente de alimentación 24 V','Electrónica','Línea técnica',10,'fuente','Fuente de alimentación para circuito de control.','Entrada AC · salida 24 V DC'],
 ['LM-011','Patín retráctil de puerta','Puertas','Línea técnica',6,'patin','Conjunto mecánico para acoplamiento de puertas.','Acero · montaje ajustable'],
 ['LM-012','Indicador de piso digital','Cabina','Compatible universal',2,'display','Indicador visual de posición para panel de cabina.','Pantalla LED · 24 V DC']
].map(([sku,name,category,brand,stock,art,description,spec])=>({sku,name,category,brand,stock,art,description,spec}));
export const DEFAULT_PHONE = '56934222404'; // Número comercial con código de país, sin +, p. ej. 569XXXXXXXX (reemplazar con número real).
