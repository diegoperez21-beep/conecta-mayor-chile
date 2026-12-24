window.CONECTA_DATA = {
  modules: [
    {
      id: 'm1',
      number: 1,
      icon: '📶',
      color: '#1b5e9c',
      colorSoft: '#e7f1fb',
      badgeName: 'Primer Paso',
      badgeIcon: '🌱',
      duration: '75 min',
      title: 'Primeros pasos, llamadas y conexión segura',
      summary: 'Botones, batería, llamadas, bloquear spam y cómo elegir entre Wi-Fi y datos móviles.',
      objective: 'Dominar lo básico de su celular, guardar contactos, bloquear llamadas molestas y cuidar su plan usando bien el Wi-Fi.',
      sections: [
        {
          heading: '1. Conociendo su celular por fuera',
          paragraphs: [
            'No tenga miedo de tocar la pantalla: casi nada se echa a perder por abrir una aplicación o equivocarse de botón.'
          ],
          bullets: [
            '<strong>Botón lateral (encendido):</strong> un toque corto apaga o prende la pantalla. Mantenerlo presionado permite apagar o reiniciar el equipo.',
            '<strong>Botones de volumen:</strong> suben o bajan el sonido.',
            '<strong>Reinicio semanal:</strong> si el celular se pone lento o una app se pega, reinícielo. Esto NO borra sus fotos ni sus contactos.',
            '<strong>Cuidado de la batería:</strong> use cargadores en buen estado y evite cargar el celular bajo la almohada o al sol directo.'
          ]
        },
        {
          heading: '2. Llamadas, contactos y bloqueo de spam',
          bullets: [
            '<strong>Contestar y cortar:</strong> toque o deslice el botón <strong>verde</strong> para contestar y el <strong>rojo</strong> para cortar.',
            '<strong>Guardar un contacto:</strong> abra la app <em>Teléfono</em> o <em>Contactos</em>, toque <strong>Agregar (+)</strong> y use nombres claros (ej. <em>"María Vecina"</em> o <em>"Dr. Rojas CESFAM"</em>).'
          ],
          android: 'Para bloquear spam: en <strong>Teléfono → Recientes</strong>, toque el número molesto y elija <strong>Bloquear / Marcar como spam</strong>.',
          iphone: 'Para bloquear spam: en <strong>Teléfono → Recientes</strong>, toque la letra <strong>(i)</strong> al lado del número y elija <strong>Bloquear este contacto</strong>.'
        },
        {
          heading: '3. Wi-Fi vs. Datos Móviles (cuide su plan)',
          paragraphs: [
            'Mire la franja superior de su pantalla (la <strong>Barra de estado</strong>), donde están la hora y la batería:'
          ],
          table: {
            headers: ['Icono', 'Qué significa', 'Para qué conviene'],
            rows: [
              ['Arcos (Wi-Fi)', 'Red fija de su casa o centro', 'Videos largos, videollamadas, bajar apps y respaldar fotos'],
              ['4G / 5G / LTE', 'Datos móviles de su plan', 'Mensajes, mapas y consultas breves fuera de casa'],
              ['Avión', 'Sin señal ni consumo', 'En aviones o para descansar y ahorrar batería']
            ]
          },
          android: 'Para prender o apagar Wi-Fi y Datos: deslice el dedo desde arriba hacia abajo para abrir los <strong>Ajustes rápidos</strong> y toque el botón correspondiente.',
          iphone: 'Para prender o apagar Wi-Fi y Datos: deslice desde la esquina superior derecha hacia abajo (en modelos con botón de inicio, desde abajo hacia arriba).'
        }
      ],
      scamAlert: 'En Wi-Fi públicos abiertos (plazas, terminales, cafés) no entre a su banco ni escriba claves importantes. Y si recibe una llamada automática que pide agregar un número a WhatsApp, corte con calma.',
      checklist: [
        'Reconocer los botones de encendido y volumen.',
        'Abrir la barra superior y ver si hoy uso Wi-Fi o Datos Móviles.',
        'Guardar un contacto importante con nombre y apellido.',
        'Reiniciar el celular y comprobar que no se borró nada.'
      ]
    },
    {
      id: 'm2',
      number: 2,
      icon: '👓',
      color: '#6b4280',
      colorSoft: '#f2ebf6',
      badgeName: 'Buena Vista',
      badgeIcon: '👓',
      duration: '75 min',
      title: 'Mi celular a mi medida (visión, oído y emergencia)',
      summary: 'Agrandar la letra, linterna, lupa, diferenciar sonidos y llenar su Ficha Médica.',
      objective: 'Adaptar pantalla, volumen y datos de emergencia para que el celular sea cómodo, claro y lo proteja.',
      sections: [
        {
          heading: '1. Pantalla cómoda para sus ojos',
          bullets: [
            '<strong>Brillo y descanso visual:</strong> regule el brillo desde el panel superior para evitar encandilarse.',
            '<strong>Linterna rápida:</strong> también está en el panel superior. Ideal si se corta la luz o para buscar llaves; recuerde apagarla después.',
            '<strong>Lupa:</strong> use la cámara o la app Lupa para leer etiquetas de remedios, vencimientos y boletas pequeñas.'
          ],
          android: 'Letra más grande: vaya a <strong>Ajustes → Pantalla → Tamaño de fuente</strong>. En teléfonos Samsung también puede activar el <strong>Modo fácil</strong> para íconos más grandes. Para ampliar la pantalla: <strong>Ajustes → Accesibilidad → Ampliación</strong>.',
          iphone: 'Letra más grande: vaya a <strong>Ajustes → Accesibilidad → Pantalla y tamaño del texto → Texto más grande</strong>. También puede activar <strong>Lupa</strong> y <strong>Zoom</strong> (doble toque con tres dedos).'
        },
        {
          heading: '2. Entender los sonidos (no pierda llamadas)',
          paragraphs: [
            'Muchas personas creen que su teléfono no suena, cuando solo está bajo el volumen equivocado o encendido el silencio.'
          ],
          table: {
            headers: ['Sonido', 'Qué controla', 'Estado ideal'],
            rows: [
              ['Timbre', 'Llamadas entrantes', 'Alto y activo'],
              ['Multimedia', 'Videos, música y audios', 'Ajustable al momento'],
              ['Alarma', 'Despertador y remedios', 'Siempre alto'],
              ['No molestar', 'Silencia casi todo', 'Desactivado en el día']
            ]
          },
          android: 'Aviso con luz para oír mejor: <strong>Ajustes → Accesibilidad → Audición → Notificación de flash</strong>.',
          iphone: 'Aviso con luz para oír mejor: <strong>Ajustes → Accesibilidad → Audio y visuales → Parpadeo del LED para alertas</strong>.'
        },
        {
          heading: '3. Ficha Médica y contactos de emergencia',
          paragraphs: [
            'Permite que, aunque su celular esté bloqueado, un paramédico o Carabinero vea sus alergias, medicamentos, previsión (Fonasa o Isapre) y a quién llamar.'
          ],
          android: 'Vaya a <strong>Ajustes → Seguridad y emergencia → Información médica</strong> y agregue sus contactos de emergencia.',
          iphone: 'Abra la app <strong>Salud</strong>, toque su foto arriba a la derecha y complete su <strong>Ficha médica</strong> (active "Mostrar cuando esté bloqueado").'
        }
      ],
      tip: 'Si usted tiene baja visión, existen lectores de pantalla llamados TalkBack (Android) y VoiceOver (iPhone). Pida ayuda a un familiar para probarlos antes de dejarlos encendidos.',
      checklist: [
        'Agrandar la letra para leer cómodamente sin forzar la vista.',
        'Encender y apagar la linterna desde el menú superior.',
        'Comprobar que el modo "No molestar" esté desactivado.',
        'Dejar lista su Ficha Médica con al menos un contacto de emergencia.'
      ]
    },
    {
      id: 'm3',
      number: 3,
      icon: '🔑',
      color: '#a36800',
      colorSoft: '#fdf4df',
      badgeName: 'Guardián de Claves',
      badgeIcon: '🔑',
      duration: '75 min',
      title: 'Claves seguras y correo electrónico',
      summary: 'Cómo usar Gmail, crear frases fáciles y activar la verificación en dos pasos.',
      objective: 'Leer y buscar correos en Gmail y proteger sus cuentas con claves fáciles de recordar pero muy seguras.',
      sections: [
        {
          heading: '1. Su correo electrónico (Gmail): el buzón digital',
          paragraphs: [
            'En Chile necesita correo electrónico para ClaveÚnica, Fonasa, bancos, boletas y recuperar cuentas.'
          ],
          bullets: [
            '<strong>Abrir Gmail:</strong> toque el icono del sobre de colores. Los correos nuevos aparecen en <strong>negrita</strong>.',
            '<strong>Buscar:</strong> toque la <strong>lupa</strong> arriba y escriba palabras como <em>"Fonasa"</em>, <em>"Enel"</em> o <em>"banco"</em>.',
            '<strong>Escribir un correo:</strong> toque <em>Redactar</em>, escriba la dirección (sin espacios y con <code>@</code>), ponga un asunto breve, escriba el mensaje y toque la flecha enviar.',
            '<strong>Spam / Correo no deseado:</strong> revíselo si espera una boleta que no llega, pero no abra enlaces raros.'
          ]
        },
        {
          heading: '2. El método fácil: "Frase de 4 palabras"',
          paragraphs: [
            'No use su RUT, su año de nacimiento ni <code>123456</code>. Tampoco invente códigos imposibles que luego se olvidan. Una <strong>frase larga de 4 palabras</strong> es más segura y mucho más fácil de recordar:'
          ],
          bullets: [
            'Ejemplo: <strong><code>Mate-Cordillera-Sol-48!</code></strong>',
            'Para cambiar por servicio, agregue una pista final: <code>...G</code> para Google, <code>...CU</code> para ClaveÚnica.',
            '<strong>Dónde guardar sus claves:</strong> use el gestor integrado del teléfono (<strong>Google</strong> o app <strong>Contraseñas de Apple</strong>), o <strong>Bitwarden</strong>. Si prefiere papel, use una <strong>libreta privada en casa</strong> — nunca en la billetera ni en fotos de WhatsApp.'
          ]
        },
        {
          heading: '3. Verificación en dos pasos (el segundo candado)',
          paragraphs: [
            'Aunque alguien descubra su clave, no podrá entrar sin un segundo código que solo llega a su propio celular.'
          ],
          bullets: [
            '<strong>En WhatsApp:</strong> vaya a <em>Ajustes → Cuenta → Verificación en dos pasos</em> y cree un PIN de 6 dígitos que usted elija.',
            '<strong>En Gmail / Google:</strong> entre a <em>Cuenta de Google → Seguridad → Verificación en dos pasos</em>.',
            '<strong>En bancos chilenos:</strong> se llama <strong>BE Pass</strong> (BancoEstado), Mi Pass o DigiPass.'
          ]
        }
      ],
      scamAlert: 'Jamás le diga a nadie el código de 6 dígitos que llega por SMS ni su clave BE Pass. Ningún banco, ChileAtiende ni WhatsApp lo llamará para pedírselo.',
      checklist: [
        'Abrir Gmail y encontrar un correo usando la lupa.',
        'Pensar una frase de 4 palabras personal (sin compartirla).',
        'Activar la verificación en dos pasos en WhatsApp.',
        'Confirmar que su celular tiene bloqueo de pantalla (PIN, huella o rostro).'
      ]
    },
    {
      id: 'm4',
      number: 4,
      icon: '💬',
      color: '#1b7050',
      colorSoft: '#e5f5ee',
      badgeName: 'Voz y Familia',
      badgeIcon: '💬',
      duration: '90 min',
      title: 'WhatsApp sin enredos y buena convivencia',
      summary: 'Audios con candado, dictado por voz, fotos, videollamadas y salir de grupos en silencio.',
      objective: 'Comunicarse con calma y claridad en WhatsApp, protegiendo su privacidad y la tranquilidad de sus grupos.',
      sections: [
        {
          heading: '1. Notas de voz sin que se corten (técnica del candado)',
          bullets: [
            '1) Entre al chat y mantenga apretado el <strong>micrófono verde</strong> (esquina inferior derecha).',
            '2) Sin soltar, <strong>deslice hacia arriba</strong> hasta el icono del <strong>candado</strong>.',
            '3) Suelte el dedo, hable tranquilo y al terminar toque <strong>Enviar</strong> (o el basurero para borrar).',
            '<strong>Escuchar en privado:</strong> mientras suena un audio, <strong>acerque el celular al oído</strong> como en una llamada; el sonido bajará automáticamente al auricular interno.'
          ]
        },
        {
          heading: '2. Dictado por voz (hablar para que se escriba solo)',
          bullets: [
            'Toque el espacio de escritura para abrir el teclado.',
            'Busque el <strong>micrófono pequeño del teclado</strong> (NO el botón verde de WhatsApp).',
            'Tóquelo una vez, hable claro (puede decir <em>"coma"</em> o <em>"punto"</em>), revise y envíe.'
          ]
        },
        {
          heading: '3. Fotos, búsqueda y videollamadas',
          bullets: [
            '<strong>Foto al instante:</strong> toque el icono de la <strong>cámara</strong> dentro del chat.',
            '<strong>Videollamada vs. llamada:</strong> arriba a la derecha, el <strong>teléfono</strong> es solo voz y la <strong>cámara</strong> es videollamada (imagen y voz).',
            '<strong>Buscar mensajes antiguos:</strong> use la <strong>lupa</strong> de arriba y escriba <em>"receta"</em>, <em>"doctor"</em> o <em>"dirección"</em>.'
          ],
          android: 'Para enviar una foto ya guardada: toque el icono del <strong>clip</strong> → <strong>Galería</strong> → elija la foto → Enviar.',
          iphone: 'Para enviar una foto ya guardada: toque el signo <strong>+</strong> → <strong>Fotos</strong> → elija la foto → Enviar.'
        },
        {
          heading: '4. Silenciar, archivar y salir en silencio',
          bullets: [
            '<strong>Silenciar:</strong> quita sonidos y vibraciones (8 horas, 1 semana o Siempre), pero el chat sigue visible.',
            '<strong>Archivar:</strong> guarda el chat fuera de la lista principal sin borrar ningún mensaje.',
            '<strong>Salir en silencio:</strong> hoy WhatsApp permite salir de un grupo <strong>sin avisar a todos</strong> (solo se entera quien administra). ¡No invente excusas como "cambiaré de número"!',
            '<strong>Privacidad:</strong> vaya a <em>WhatsApp → Ajustes → Privacidad</em> y elija <strong>"Mis contactos"</strong> en Foto de perfil, Info y Estado.',
            '<strong>Buena convivencia:</strong> evite escribir tarde de noche (22:00 a 08:30), responda saludos personales por privado y evite cadenas largas.'
          ]
        }
      ],
      scamAlert: 'Si un número que NO tiene guardado le escribe "Hola mamá/papá, cambié de número y necesito plata urgente", NO transfiera nada. Llame siempre al número antiguo de su familiar.',
      checklist: [
        'Enviar un mensaje escrito usando el dictado por voz.',
        'Grabar un audio corto con el candado y oírlo pegado al oído.',
        'Hacer una videollamada de prueba con un familiar.',
        'Configurar Foto de perfil en "Mis contactos".'
      ]
    },
    {
      id: 'm5',
      number: 5,
      icon: '🧹',
      color: '#16707a',
      colorSoft: '#e4f4f6',
      badgeName: 'Memoria Sana',
      badgeIcon: '📸',
      duration: '60 min',
      title: 'Memoria libre y respaldo de recuerdos',
      summary: 'Caché vs datos, limpieza de WhatsApp (>5 MB), papelera y respaldo en Google Fotos o iCloud.',
      objective: 'Liberar espacio sin miedo a borrar sus recuerdos y comprobar que sus fotos tienen copia segura.',
      sections: [
        {
          heading: '1. Dos botones muy distintos (solo Android)',
          bullets: [
            '<strong>Borrar caché (seguro):</strong> limpia archivos temporales ("envoltorios vacíos"). NO borra fotos, mensajes ni cuentas.',
            '<strong>Borrar datos (cuidado):</strong> deja la app como recién instalada y cierra su sesión. Evítelo.'
          ]
        },
        {
          heading: '2. Limpieza segura en 5 pasos',
          bullets: [
            '1) Mire qué ocupa más en <strong>Ajustes → Almacenamiento</strong>.',
            '2) En WhatsApp: vaya a <em>Ajustes → Almacenamiento y datos → Administrar almacenamiento → <strong>De más de 5 MB</strong></em> y borre videos pesados sin perder sus chats.',
            '3) Limpie la carpeta <strong>Descargas</strong> (boletas o PDFs viejos que ya no necesita).',
            '4) Vacíe la <strong>Papelera de Fotos</strong> (guarda lo borrado por 30 días).',
            '5) Archive apps que casi no abre. <strong>NO instale "apps limpiadoras"</strong>: suelen traer publicidad y gastar batería.'
          ]
        },
        {
          heading: '3. La nube: el espejo seguro de sus fotos',
          table: {
            headers: ['Servicio', 'Para qué celular', 'Espacio gratis'],
            rows: [
              ['Google Fotos', 'Android (y también iPhone)', '15 GB compartidos con Gmail'],
              ['iCloud', 'iPhone (iOS)', '5 GB'],
              ['Computador con cable', 'Cualquiera (sin pagar nube)', 'El espacio de su computador']
            ]
          },
          paragraphs: [
            'Active siempre la opción <strong>"Respaldar solo con Wi-Fi"</strong> para no gastar los gigas de su plan.'
          ]
        }
      ],
      tip: 'Regla de Oro: antes de borrar una foto del celular, confirme que aparece en Google Fotos o iCloud (nube con tilde) o en su computador.',
      checklist: [
        'Revisar cuánto espacio libre tiene su celular hoy.',
        'Borrar 2 o 3 videos pesados desde WhatsApp > De más de 5 MB.',
        'Verificar la fecha de su última copia en Google Fotos o iCloud.'
      ]
    },
    {
      id: 'm6',
      number: 6,
      icon: '🛍️',
      color: '#b85028',
      colorSoft: '#fceee8',
      badgeName: 'Uso Diario',
      badgeIcon: '⏰',
      duration: '60 min',
      title: 'Aplicaciones seguras y herramientas del día a día',
      summary: 'Tiendas oficiales, evitar cobros ocultos, escanear códigos QR y alarmas de remedios.',
      objective: 'Instalar solo apps confiables, revisar suscripciones y usar el celular como ayuda práctica diaria.',
      sections: [
        {
          heading: '1. Dónde SÍ descargar aplicaciones',
          android: 'Use siempre <strong>Google Play Store</strong> (triángulo de colores). Mantenga activo <strong>Google Play Protect</strong>. Nunca instale archivos APK enviados por WhatsApp.',
          iphone: 'Use siempre <strong>App Store</strong> (ícono azul con una "A"). En iPhone no necesita instalar antivirus externos.'
        },
        {
          heading: '2. Antes de tocar "Instalar", revise 3 cosas',
          bullets: [
            '<strong>Creador conocido:</strong> Google, Apple, BancoEstado, Fonasa, Ministerio de Transportes, etc.',
            '<strong>Comentarios reales:</strong> lea 3 o 4 opiniones recientes para detectar cobros o fallas.',
            '<strong>Permisos lógicos:</strong> si una linterna pide sus contactos o ubicación, desconfíe y no la instale.'
          ]
        },
        {
          heading: '3. Evite suscripciones "invisibles"',
          bullets: [
            'Si una app dice <em>"Prueba gratis 7 días"</em> y pide tarjeta, ponga una alarma 2 días antes para cancelar si no la quiere.'
          ],
          android: 'Revisar cobros: <strong>Play Store → su foto arriba → Pagos y suscripciones → Suscripciones</strong>.',
          iphone: 'Revisar cobros: <strong>Ajustes → su nombre arriba → Suscripciones</strong>.'
        },
        {
          heading: '4. Códigos QR, alarmas y notas',
          bullets: [
            '<strong>Escanear QR:</strong> abra la cámara normal, apunte al cuadrado blanco y negro por 2 segundos y toque el enlace (fíjese siempre en la dirección que se abrirá).',
            '<strong>Alarma de remedios:</strong> en la app <em>Reloj → Alarma</em>, elija la hora, escriba el nombre del remedio y active <em>Repetir todos los días</em>.',
            '<strong>Lista de compras o preguntas al médico:</strong> use <em>Google Keep</em> o <em>Notas</em>.'
          ]
        }
      ],
      scamAlert: 'En estacionamientos o pagos, revise que no haya un sticker QR falso pegado encima del original. Si al escanear le pide clave bancaria, cierre de inmediato.',
      checklist: [
        'Revisar si tiene alguna suscripción activa en su tienda de apps.',
        'Crear una alarma diaria de prueba con etiqueta de remedio o agua.',
        'Probar apuntar con la cámara a un código QR seguro.'
      ]
    },
    {
      id: 'm7',
      number: 7,
      icon: '🛡️',
      color: '#b33025',
      colorSoft: '#fdeceb',
      badgeName: 'Escudo Antiestafas',
      badgeIcon: '🛡️',
      duration: '90 min',
      title: 'Escudo antiestafas y seguridad bancaria en Chile',
      summary: 'Dominios reales vs candado, estafas comunes en Chile, BE Pass, Ley 20.009 y número 1212.',
      objective: 'Reconocer los engaños más usados en Chile, operar con su banco sin miedo y saber a quién llamar ante una urgencia.',
      sections: [
        {
          heading: '1. El gran mito del candado HTTPS',
          paragraphs: [
            'Hoy la mayoría de los sitios falsos <strong>también muestran un candado y <code>https://</code></strong>. Lo más importante es leer el <strong>dominio exacto</strong>:'
          ],
          bullets: [
            'Real BancoEstado: <strong><code>bancoestado.cl</code></strong> ✅',
            'Falso: <code>bancoestado-alerta-segura.xyz</code> ❌',
            'Sitios del Estado de Chile: siempre terminan en <strong><code>.gob.cl</code></strong> (ej. <code>chileatiende.gob.cl</code>, <code>fonasa.gob.cl</code>).'
          ]
        },
        {
          heading: '2. Las estafas más frecuentes en Chile',
          bullets: [
            '<strong>"Cambié de número":</strong> falso hijo/nieto pidiendo plata urgente. → Llame al número antiguo.',
            '<strong>Falso BancoEstado / CuentaRUT:</strong> SMS de cuenta bloqueada o falso ejecutivo pidiendo su clave o <strong>BE Pass</strong>.',
            '<strong>Falso CorreosChile / TAG / SII:</strong> aviso de encomienda retenida o deuda urgente por SMS.',
            '<strong>Robo de WhatsApp:</strong> alguien pide el código de 6 dígitos que llegó por SMS.',
            '<strong>Bono falso:</strong> los bonos solo se revisan en <code>chileatiende.gob.cl</code>.',
            '<strong>Falsa compra / pantallazo falso:</strong> siempre verifique el saldo dentro de su propia app del banco.'
          ]
        },
        {
          heading: '3. Ley de Fraudes y qué hacer en una urgencia',
          paragraphs: [
            'En Chile, la <strong>Ley 20.009</strong> (y modificaciones como la Ley 21.673) lo protege frente a cargos o transferencias no reconocidas cuando avisa de inmediato y cuida sus claves.'
          ],
          bullets: [
            '1) Llame al <strong>1212</strong> (línea única de emergencias bancarias en Chile, 24/7) o al <strong>800 80 20 20</strong> (BancoEstado).',
            '2) Bloquee su chip con su compañía telefónica (Entel, Movistar, WOM o Claro).',
            '3) Avise a su familia si le robaron el WhatsApp.',
            '4) Denuncie en <strong>Carabineros (133)</strong> o <strong>PDI (134)</strong> guardando pantallazos.'
          ]
        }
      ],
      scamAlert: 'Ante la urgencia, haga una PAUSA de 10 segundos. Los estafadores siempre lo apuran para que no piense ni llame a confirmar.',
      checklist: [
        'Jugar al "Detector de Estafas Chilenas" en la pestaña Practicar.',
        'Jugar a "¿Qué dice el enlace?" para reconocer dominios .gob.cl.',
        'Guardar en sus contactos el 1212 (Emergencias Bancarias).'
      ]
    },
    {
      id: 'm8',
      number: 8,
      icon: '🏛️',
      color: '#143a6b',
      colorSoft: '#e7eff9',
      badgeName: 'Ciudadano Digital',
      badgeIcon: '⭐',
      duration: '90 min',
      title: 'Trámites, salud y movilidad en Chile',
      summary: 'ClaveÚnica, ChileAtiende (101), Fonasa, Salud Responde, farmacias de turno y Red Movilidad.',
      objective: 'Usar con autonomía los principales portales del Estado de Chile, salud y transporte público.',
      sections: [
        {
          heading: '1. Trámites del Estado sin filas',
          bullets: [
            '<strong>ClaveÚnica (<code>claveunica.gob.cl</code>):</strong> su llave digital oficial para trámites del Estado. No la comparta con desconocidos.',
            '<strong>ChileAtiende (<code>chileatiende.gob.cl</code> · tel. 101):</strong> consulte fechas de pago de pensión, PGU, bonos y certificados oficiales.',
            '<strong>Fono Mayor SENAMA (<code>800 400 035</code>):</strong> orientación gratuita para personas mayores (lunes a viernes, 09:00 a 18:00).'
          ]
        },
        {
          heading: '2. Salud digital en Chile',
          bullets: [
            '<strong>Fonasa (<code>fonasa.gob.cl</code>):</strong> en <em>Mi Fonasa</em> puede descargar certificados y comprar bonos.',
            '<strong>Salud Responde (<code>600 360 7777</code>):</strong> orientación oficial del MINSAL las <strong>24 horas</strong>, todos los días.',
            '<strong>Farmacias de turno:</strong> consulte en <code>chileatiende.gob.cl</code> (sección <em>Busca tu farmacia</em>) o llamando a Salud Responde. Antes de salir de noche, verifique dirección y llame si hay teléfono.'
          ]
        },
        {
          heading: '3. Moverse por la ciudad con confianza',
          bullets: [
            '<strong>Google Maps:</strong> escriba <em>"CESFAM más cercano"</em> o <em>"Farmacia"</em> y toque <strong>Cómo llegar</strong>. Elija caminar, auto o locomoción.',
            '<strong>Red Movilidad (RM):</strong> la app oficial <strong>Red Movilidad</strong> muestra cuándo llega la micro y permite usar <strong>bip!QR</strong> con ClaveÚnica (no consume sus datos móviles en Claro, Entel, Movistar y WOM).',
            '<strong>Seguridad al caminar:</strong> deténgase en un lugar seguro e iluminado para mirar el mapa.'
          ]
        }
      ],
      tip: '¡Felicitaciones! Completar estos 8 módulos lo convierte en un usuario autónomo y seguro. Vuelva a repasar cualquier módulo cuando lo necesite.',
      checklist: [
        'Ingresar manualmente a chileatiende.gob.cl y verificar el .gob.cl.',
        'Buscar su CESFAM o farmacia más cercana en Google Maps.',
        'Ubicar el teléfono de Salud Responde (600 360 7777) en la pestaña Ayuda Chile.'
      ]
    }
  ],

  scamCases: [
    {
      channel: 'SMS · +56 9 4412 88xx',
      sender: 'BancoEstado-Alerta',
      text: 'URGENTE: Su CuentaRUT fue bloqueada por seguridad. Reactívela en menos de 2 horas ingresando aquí: https://bancoestado-seguridad-cl.xyz/clave',
      isScam: true,
      flags: ['Prisa ("URGENTE")', 'Dominio falso (.xyz)', 'Enlace por SMS'],
      explain: '<strong>¡Es ESTAFA!</strong> Tres pistas claras: 1) Apura con "URGENTE" y 2 horas; 2) El dominio real es <code>.xyz</code>, NO <code>bancoestado.cl</code>; 3) Ningún banco envía enlaces por SMS para reactivar claves.'
    },
    {
      channel: 'WhatsApp · Número no guardado',
      sender: '+56 9 7731 09xx',
      text: 'Hola mamá, se me cayó el celular al agua y estoy usando este número nuevo. Porfa hazme una transferencia de $85.000 urgente para arreglarlo, más tarde te llamo.',
      isScam: true,
      flags: ['Número desconocido', 'Pide dinero urgente', 'No deja llamar'],
      explain: '<strong>¡Es ESTAFA ("Cambié de número")!</strong> Nunca transfiera dinero por un mensaje de un número desconocido. Llame siempre al número antiguo de su hijo/a o nieto/a para confirmar.'
    },
    {
      channel: 'SMS · +56 9 6120 55xx',
      sender: 'Correos-Entrega',
      text: 'Su paquete no pudo entregarse por falta de pago de aduana ($1.950). Actualice su dirección y pague aquí: http://correoschile-pago.info',
      isScam: true,
      flags: ['Pago pequeño trampa', 'Dominio .info', 'Sin https'],
      explain: '<strong>¡Es ESTAFA!</strong> Piden un monto pequeño para robar los datos de su tarjeta. La web oficial es <code>correos.cl</code>, nunca un enlace terminado en <code>.info</code>.'
    },
    {
      channel: 'WhatsApp · Contacto de confianza',
      sender: 'Vecina Carmen',
      text: 'Hola, disculpa, te llegó un código de 6 dígitos por mensaje de texto a ti? Lo pedí por error con tu número, me lo reenvías porfa?',
      isScam: true,
      flags: ['Pide código de 6 dígitos', 'Suplantación probable'],
      explain: '<strong>¡Es ESTAFA (robo de WhatsApp)!</strong> Probablemente le robaron la cuenta a su vecina y ahora intentan robar la suya. Jamás comparta códigos de 6 dígitos.'
    },
    {
      channel: 'Correo electrónico',
      sender: 'notificaciones@fonasa.gob.cl',
      text: 'Le recordamos que puede descargar su Certificado de Afiliación cuando lo necesite ingresando directamente a www.fonasa.gob.cl con su RUT y ClaveÚnica. No responda este correo.',
      isScam: false,
      flags: ['Termina en .gob.cl', 'Sin prisa ni amenazas', 'No pide claves'],
      explain: '<strong>Es un aviso SEGURO (buen ejemplo).</strong> Termina en <strong>.gob.cl</strong>, no pide claves por correo, no lo apura ni incluye enlaces sospechosos — lo invita a entrar usted mismo a <code>fonasa.gob.cl</code>.'
    },
    {
      channel: 'WhatsApp · Grupo familiar',
      sender: 'Cadena reenviada',
      text: '🎉 ¡Gobierno entrega BONO INVIERNO EXTRA de $150.000! Entra ya y reenvía este mensaje a 10 grupos antes de medianoche para cobrarlo.',
      isScam: true,
      flags: ['Promesa demasiado buena', 'Pide reenviar a 10 grupos', 'Sin fuente oficial'],
      explain: '<strong>¡Es ESTAFA / cadena falsa!</strong> El Estado jamás pide reenviar mensajes a 10 grupos para entregar bonos. Los beneficios oficiales solo se consultan en <code>chileatiende.gob.cl</code> o llamando al 101.'
    },
    {
      channel: 'SMS · Centro de salud',
      sender: 'CESFAM Las Condes',
      text: 'Recordatorio: tiene hora con medicina general el martes 14 a las 10:30 hrs. Si no puede asistir, llame al teléfono habitual del CESFAM. No pedimos pagos ni claves.',
      isScam: false,
      flags: ['Sin enlaces raros', 'No pide dinero ni claves', 'Cita conocida'],
      explain: '<strong>Parece SEGURO.</strong> Solo recuerda una hora que usted efectivamente pidió, no incluye enlaces raros, no solicita transferencias ni códigos SMS.'
    }
  ],

  domainCases: [
    {
      url: 'https://www.bancoestado.cl',
      prefix: 'https://www.',
      realDomain: 'bancoestado.cl',
      suffix: '',
      isSafe: true,
      explain: '<strong>Sitio OFICIAL ✅</strong> Termina exactamente en <code>bancoestado.cl</code>. Aun así, lo más seguro es escribirlo usted o usar la app oficial.'
    },
    {
      url: 'https://www.bancoestado.cl.verificacion-segura.com',
      prefix: 'https://www.bancoestado.cl.',
      realDomain: 'verificacion-segura.com',
      suffix: '',
      isSafe: false,
      explain: '<strong>¡SITIO FALSO ❌!</strong> Aunque tiene candado y dice "bancoestado.cl" al principio, lo que manda es el final antes de la barra: <code>verificacion-segura.com</code>.'
    },
    {
      url: 'https://www.chileatiende.gob.cl',
      prefix: 'https://www.',
      realDomain: 'chileatiende.gob.cl',
      suffix: '',
      isSafe: true,
      explain: '<strong>Sitio OFICIAL del Estado ✅</strong> Termina en <code>.gob.cl</code>, dominio exclusivo del Gobierno de Chile.'
    },
    {
      url: 'https://claveunica-chile-renovar.online',
      prefix: 'https://',
      realDomain: 'claveunica-chile-renovar.online',
      suffix: '',
      isSafe: false,
      explain: '<strong>¡SITIO FALSO ❌!</strong> Aunque tenga candado, termina en <code>.online</code> y NO en <code>.gob.cl</code>. La real es <code>claveunica.gob.cl</code>.'
    },
    {
      url: 'https://www.fonasa.gob.cl',
      prefix: 'https://www.',
      realDomain: 'fonasa.gob.cl',
      suffix: '',
      isSafe: true,
      explain: '<strong>Sitio OFICIAL ✅</strong> Termina en <code>fonasa.gob.cl</code>.'
    }
  ],

  statusIcons: [
    {
      id: 'wifi',
      symbol: '📶',
      label: 'Wi-Fi',
      title: 'Wi-Fi (Arcos / abanico)',
      desc: 'Su celular está conectado a internet fijo (por ejemplo, el de su casa). <strong>No descuenta los gigas de su plan</strong>. Ideal para videollamadas, videos y actualizar apps.'
    },
    {
      id: 'data',
      symbol: '4G',
      label: 'Datos',
      title: 'Datos móviles (4G / 5G / LTE)',
      desc: 'Está usando internet de su compañía telefónica (Entel, Movistar, WOM, Claro). <strong>Sí consume su plan o saldo</strong>. Úselo para mensajes, mapas y consultas breves fuera de casa.'
    },
    {
      id: 'dnd',
      symbol: '🌙',
      label: 'Silencio',
      title: 'Modo No molestar (Luna)',
      desc: 'Si esta media luna está encendida, <strong>el celular silencia llamadas y avisos</strong>. Si espera una llamada importante del médico o familia, asegúrese de dejarlo apagado.'
    },
    {
      id: 'plane',
      symbol: '✈️',
      label: 'Avión',
      title: 'Modo avión',
      desc: 'Desconecta llamadas, Wi-Fi y datos móviles. No recibirá mensajes ni llamadas mientras esté encendido. Útil en aviones o para cargar más rápido.'
    },
    {
      id: 'bat',
      symbol: '🔋',
      label: '82%',
      title: 'Nivel de batería',
      desc: 'Muestra cuánta carga queda. Si baja de 20% conviene cargar el celular con un cargador seguro (nunca bajo la almohada).'
    }
  ],

  emergencyNumbers: [
    { num: '131', tel: '131', name: 'SAMU (Ambulancia)', desc: 'Urgencias médicas · Gratis 24/7', urgent: true },
    { num: '132', tel: '132', name: 'Bomberos', desc: 'Incendios y rescates · Gratis 24/7', urgent: true },
    { num: '133', tel: '133', name: 'Carabineros de Chile', desc: 'Emergencias y delitos · Gratis 24/7', urgent: true },
    { num: '134', tel: '134', name: 'PDI', desc: 'Denuncias y cibercrimen · Gratis 24/7', urgent: true },
    { num: '*4242', tel: '*4242', name: 'Denuncia Seguro', desc: 'Denuncia anónima gratuita desde celular', urgent: true },
    { num: '1212', tel: '1212', name: 'Emergencias Bancarias (ABIF)', desc: 'Línea única gratuita 24/7 para bloquear su banco', urgent: true },
    { num: '800 80 20 20', tel: '800802020', name: 'Bloqueo BancoEstado', desc: 'Robo, pérdida o fraude · Gratis 24/7', urgent: true },
    { num: '600 200 7000', tel: '6002007000', name: 'Atención BancoEstado', desc: 'Consultas generales y productos', urgent: false },
    { num: '800 400 035', tel: '800400035', name: 'Fono Mayor SENAMA', desc: 'Orientación gratuita · Lunes a viernes 09:00 a 18:00', urgent: false },
    { num: '600 360 7777', tel: '6003607777', name: 'Salud Responde (MINSAL)', desc: 'Orientación médica y farmacias de turno · 24/7', urgent: false },
    { num: '101', tel: '101', name: 'ChileAtiende', desc: 'PGU, bonos, pensiones y trámites del Estado', urgent: false }
  ],

  officialLinks: [
    { name: 'ClaveÚnica', url: 'https://www.claveunica.gob.cl', desc: 'Su llave digital para trámites del Estado' },
    { name: 'ChileAtiende', url: 'https://www.chileatiende.gob.cl', desc: 'PGU, beneficios, certificados y Busca tu farmacia' },
    { name: 'Fonasa', url: 'https://www.fonasa.gob.cl', desc: 'Certificados de afiliación y compra de bonos' },
    { name: 'SERNAC', url: 'https://www.sernac.cl', desc: 'Derechos del consumidor y reclamos' },
    { name: 'Red Movilidad', url: 'https://www.red.cl', desc: 'Transporte público RM y pago bip!QR' }
  ],

  glossary: [
    { term: 'App (Aplicación)', def: 'Programa que se usa en el celular, como WhatsApp, Gmail o Google Maps.' },
    { term: 'Barra de estado', def: 'Franja angosta de arriba donde se ven la hora, la batería, el Wi-Fi o el 4G/5G.' },
    { term: 'BE Pass', def: 'Clave digital de 6 dígitos dentro de la app de BancoEstado para autorizar transferencias de forma segura.' },
    { term: 'Caché', def: 'Archivos temporales que juntan las apps. Borrarla libera espacio sin borrar fotos ni mensajes.' },
    { term: 'Código QR', def: 'Cuadrado blanco y negro que se lee con la cámara del celular para abrir menús, pagos o trámites.' },
    { term: 'Datos móviles (4G / 5G)', def: 'Internet que consume el plan o saldo de su compañía telefónica.' },
    { term: 'Dominio', def: 'Nombre real de una página web (ej. fonasa.gob.cl o bancoestado.cl). Es la mejor pista para saber si es oficial.' },
    { term: 'Enlace (link)', def: 'Texto o dirección que al tocarla lo lleva a otra página. Nunca toque enlaces de desconocidos.' },
    { term: 'Nube', def: 'Lugar seguro en internet donde se guarda una copia de sus fotos (Google Fotos o iCloud).' },
    { term: 'Phishing / Smishing', def: 'Engaño por correo, WhatsApp o SMS que imita a un banco o empresa para robar claves o dinero.' },
    { term: 'Respaldo', def: 'Copia de seguridad de sus fotos y datos para no perderlos si el celular falla o se extravía.' },
    { term: 'Spam', def: 'Llamadas o mensajes molestos no deseados, muchas veces usados para vender o estafar.' },
    { term: 'Verificación en dos pasos', def: 'Segundo candado de seguridad que pide un código extra además de su clave.' },
    { term: 'Wi-Fi', def: 'Internet inalámbrico fijo (como el de su casa) que no descuenta de los gigas de su plan móvil.' }
  ],

  dailyChallenges: [
    {
      question: '¿Qué número gratuito puede marcar 24/7 en Chile si le roban sus tarjetas o el celular con app del banco?',
      options: ['1212', '101', '600 360 7777'],
      correct: 0,
      feedback: '¡Exacto! El <strong>1212</strong> es la línea única gratuita de emergencias bancarias en Chile (24/7).'
    },
    {
      question: 'En Android, ¿qué botón limpia archivos temporales SIN borrar sus fotos ni mensajes?',
      options: ['Borrar datos', 'Borrar caché', 'Formatear'],
      correct: 1,
      feedback: '¡Muy bien! <strong>Borrar caché</strong> solo elimina residuos temporales y deja intactos sus recuerdos.'
    },
    {
      question: 'Si una página web tiene un candado 🔒 arriba, ¿eso garantiza que NO es una estafa?',
      options: ['Sí, siempre es segura', 'No, también hay que mirar el dominio'],
      correct: 1,
      feedback: '¡Excelente ojo! Hoy los sitios falsos también tienen candado. Mire siempre el final: ej. <strong>.gob.cl</strong> o <strong>bancoestado.cl</strong>.'
    },
    {
      question: '¿Cuál de estas conexiones conviene usar para ver videos largos o respaldar fotos sin gastar su plan?',
      options: ['Wi-Fi de casa', '4G / 5G en la calle'],
      correct: 0,
      feedback: '¡Perfecto! El <strong>Wi-Fi</strong> de su casa no descuenta de los gigas de su plan móvil.'
    },
    {
      question: 'Si un número desconocido le pide por WhatsApp el código de 6 dígitos que llegó por SMS, ¿qué debe hacer?',
      options: ['Enviárselo si parece un vecino', 'Nunca compartirlo'],
      correct: 1,
      feedback: '¡Así se protege! Ese código es la llave de su cuenta y jamás debe entregarse a nadie.'
    }
  ],

  memoryPairs: [
    { id: 'wifi', icon: '📶', label: 'Wi-Fi', hint: 'Internet fijo de casa' },
    { id: 'lupa', icon: '🔍', label: 'Buscar', hint: 'Encuentra mensajes o fotos' },
    { id: 'candado', icon: '🔒', label: 'Candado', hint: 'Audio sin soltar el dedo' },
    { id: 'linterna', icon: '🔦', label: 'Linterna', hint: 'Luz en la oscuridad' },
    { id: 'camara', icon: '📷', label: 'Cámara', hint: 'Fotos, video y QR' },
    { id: 'alarma', icon: '⏰', label: 'Alarma', hint: 'Recordatorio de remedios' }
  ],

  passphraseIdeas: [
    'Copihue-Lago-Pan-26!',
    'Mate-Cordillera-Sol-48!',
    'Cueca-Araucaria-Te-72!',
    'Palta-Valpo-Cafe-35!',
    'Queltehue-Rio-Mar-19!'
  ]
};
