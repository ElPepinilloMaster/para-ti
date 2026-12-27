/**
 * ============================================================================
 * CONFIGURACIÓN CENTRAL — “Un pequeño lugar para ti ♡”
 * Edita aquí fácilmente las fotografías, música, mensajes, preguntas y carta.
 * ============================================================================
 */
window.APP_CONFIG = {
  tituloExperiencia: "Recuerdos que empiezan y no terminan♡",

  // --------------------------------------------------------------------------
  // 1. FOTOGRAFÍAS Y MÚSICA
  // Reemplaza los marcadores por la ruta relativa de tu archivo, por ejemplo:
  //   fotoPrincipal: "I1.png"
  //   musicaArchivo: "cancion.mp3"
  // Si se deja el marcador tal cual, la página muestra un diseño temporal bonito
  // sin errores.
  // --------------------------------------------------------------------------
  media: {
    fotoPrincipal: "ImagenPrincipal.jpeg",
    fotoPrincipalPie: "Un pequeño lugar pensando en ti ♡",
    fotoRompecabezas: "FOTO_ROMPECABEZAS_AQUI"
  },

  // --------------------------------------------------------------------------
  // 1A. LISTA DE CANCIONES (REPRODUCTOR DE VINILO)
  // Puedes agregar todas las canciones que quieras aquí.
  // Cambia "MUSICA_1_AQUI" por tu archivo (ej. "cancion1.mp3") y
  // "PORTADA_1_AQUI" por la foto de portada (opcional).
  // --------------------------------------------------------------------------
  playlist: [
    {
      titulo: "Por Primera Vez",
      artista: "Camilo & Evaluna Montaner ♡",
      archivo: "can1.mp3",
      portada: "PORTADA_1_AQUI"
    },
    {
      titulo: "Eres",
      artista: "Café Tacvba ✨",
      archivo: "can2.mp3",
      portada: "PORTADA_2_AQUI"
    },
    {
      titulo: "Ojitos Lindos",
      artista: "Bad Bunny ft. Bomba Estéreo 🌷",
      archivo: "can3.mp3",
      portada: "PORTADA_3_AQUI"
    }
  ],

  // --------------------------------------------------------------------------
  // 1B. GALERÍA TIPO POLAROID (“Pequeños recuerdos”)
  // Cambia cada "FOTO_GALERIA_X_AQUI" por el nombre de tu foto (ej. "I1.png")
  // --------------------------------------------------------------------------
  galeria: {
    titulo: "Pequeños recuerdos ♡",
    subtitulo: "Desliza hacia los lados para ver cada fotito",
    fotos: [
      { src: "FOTO_GALERIA_1_AQUI", icono: "🌸", fecha: "Recuerdo 01", frase: "Un momento que me sacó una sonrisa" },
      { src: "FOTO_GALERIA_2_AQUI", icono: "✨", fecha: "Recuerdo 02", frase: "Esa vibra tan bonita que tienes" },
      { src: "FOTO_GALERIA_3_AQUI", icono: "🌷", fecha: "Recuerdo 03", frase: "Me encanta compartir ratitos contigo" },
      { src: "FOTO_GALERIA_4_AQUI", icono: "🦋", fecha: "Recuerdo 04", frase: "Ojalá vengan muchos más momentos así" },
      { src: "FOTO_GALERIA_5_AQUI", icono: "♡", fecha: "Recuerdo 05", frase: "Un espacio guardado para nosotros" }
    ]
  },

  // --------------------------------------------------------------------------
  // 2. ETAPA 1 — BIENVENIDA
  // --------------------------------------------------------------------------
  bienvenida: {
    titulo: "Tengo algo especial que quiero compartir contigo",
    subtitulo: "Preparé algo bonito pensando en ti",
    boton: "Comenzar ♡"
  },

  // --------------------------------------------------------------------------
  // 3. ETAPA 2 — MENSAJES PERSONALES
  // --------------------------------------------------------------------------
  mensajes: {
    titulo: "Pequeñas cosas que quiero contarte",
    botonFinal: "Ahora viene algo divertido 🎮",
    lista: [
      {
        icono: "✨",
        titulo: "Una pequeña coincidencia",
        texto: "A veces conoces personas sin imaginar que terminarán sacándote una sonrisa."
      },
      {
        icono: "💬",
        titulo: "Algo que me gusta",
        texto: "Me gusta cuando podemos conversar, incluso cuando hablamos de las cosas más simples."
      },
      {
        icono: "🌷",
        titulo: "Una confesión pequeña",
        texto: "No sé si lo notas, pero a veces espero con ganas poder hablar contigo."
      },
      {
        icono: "⏳",
        titulo: "Una indirecta",
        texto: "Eres una de esas personas con las que el tiempo pasa demasiado rápido."
      },
      {
        icono: "♡",
        titulo: "Algo que quiero",
        texto: "Me gustaría conocerte mucho más y descubrir esas pequeñas cosas que te hacen ser tú."
      }
    ]
  },

  // --------------------------------------------------------------------------
  // 4. ETAPA 3 — CINCO MINIJUEGOS (MENSAJES AL GANAR)
  // --------------------------------------------------------------------------
  juegos: {
    titulo: "Cinco pequeños juegos para ti",
    subtitulo: "Juega a tu ritmo. No hay respuestas incorrectas ni castigos ♡",
    mensajeTodosCompletos: "¡Terminaste todos los juegos! Hay unas preguntas que quiero hacerte ♡",
    victorias: {
      1: "¡Lo lograste! Aunque creo que el verdadero premio es poder compartir estos pequeños momentos contigo.",
      2: "Cada pieza tiene su lugar, así como cada persona puede encontrar un lugar especial en nuestra vida.",
      3: "Parece que tienes buena memoria. Ahora me pregunto cuántas cosas podríamos llegar a recordar juntos.",
      4: "Entre todas las cosas que podría estar haciendo, me gusta dedicar un ratito a pensar en ti.",
      5: "¡Lo encontraste! Parece que tienes talento para encontrar cosas bonitas."
    }
  },

  // --------------------------------------------------------------------------
  // 5. ETAPA 4 — PREGUNTAS INTERACTIVAS
  // --------------------------------------------------------------------------
  preguntas: {
    titulo: "Quiero conocerte más",
    mensajeFinal: "Llegaste hasta aquí... pero todavía tengo algo más para ti 💌",
    botonFinal: "Abrir mi última sorpresa",
    lista: [
      {
        pregunta: "¿Te gusta pasar tiempo conmigo?",
        opciones: [
          {
            texto: "Siii, me gusta mucho ❤️",
            reaccion: "Entonces tenemos que repetir esos momentos. 🥹"
          },
          {
            texto: "A veces, depende del día jaja",
            reaccion: "JAJAJA, prometo intentar que sean días divertidos."
          },
          {
            texto: "Me gustaría pasar más tiempo contigo",
            reaccion: "Creo que a mí también me gustaría mucho. ❤️"
          }
        ]
      },
      {
        pregunta: "Si pudiéramos hacer algo juntos, ¿qué elegirías?",
        opciones: [
          {
            texto: "Salir a caminar 🌷",
            reaccion: "Un paseo contigo suena bonito."
          },
          {
            texto: "Ver una película 🍿",
            reaccion: "Prometo no spoilearte la película."
          },
          {
            texto: "Comer algo rico 🍓",
            reaccion: "Compartir comida siempre es buena idea."
          },
          {
            texto: "Hablar durante horas 💬",
            reaccion: "Creo que podríamos olvidarnos de la hora."
          }
        ]
      },
      {
        pregunta: "¿Te gustaría que nos conociéramos más?",
        opciones: [
          {
            texto: "Claro que sí ❤️",
            reaccion: "Entonces tenemos algo bonito por descubrir."
          },
          {
            texto: "Me encantaría",
            reaccion: "Me acabas de sacar una sonrisa."
          },
          {
            texto: "Poco a poco 😊",
            reaccion: "Sin apuros, lo bonito también se construye poco a poco."
          }
        ]
      },
      {
        pregunta: "¿Qué crees que me gusta de ti?",
        opciones: [
          {
            texto: "Tu forma de ser",
            reaccion: "Definitivamente tienes algo especial."
          },
          {
            texto: "Tu sonrisa",
            reaccion: "Tu sonrisa tiene puntos extra."
          },
          {
            texto: "Tu manera de hablar",
            reaccion: "Me encanta cuando conversamos."
          },
          {
            texto: "Todo un poquito 🤭",
            reaccion: "JAJAJA, esa respuesta me gustó."
          }
        ]
      }
    ]
  },

  // --------------------------------------------------------------------------
  // 6. ETAPA 5 — CARTA FINAL
  // --------------------------------------------------------------------------
  carta: {
    titulo: "Una última cosita...",
    parrafos: [
      "Holaaa, llegaste hasta el final.",
      "Quizás te preguntes por qué hice todo esto. La verdad es que quería hacer algo diferente para ti, algo que te sacara una sonrisa pitufina.",
      "Quiero que sepas que me gusta tu forma de ser, me gusta conversar contigo y me gustaría seguir conociéndote.",
      "No sé qué pueda pasar más adelante, pero sí sé que me gustaría compartir más momentos contigo, reírnos, hablar de cualquier tontería y crear recuerdos bonitos.",
      "No tienes que responder nada especial después de leer esto. Simplemente quería que lo supieras.",
      "Gracias por tomarte el tiempo de recorrer este pequeño lugar. Bueno, espera... JAJAJA, ¿pensabas que ya había terminado?",
      "Es que tengo algo más que decirte.",
      "No sé cómo explicarlo, pero tienes algo que hace que hablar contigo sea bonito, incluso cuando nuestras conversaciones son de las cosas más random del mundo.",
      "Y no sé si te lo he dicho, pero espero que nunca te canses de mis ocurrencias, mis bromitas y de vez en cuando mis mensajes sin sentido. JAJAJA.",
      "Me gustaría seguir compartiendo risas contigo, molestarte un poquito, conocer más de ti y, sobre todo, seguir viendo esa sonrisa pitufina que tanto menciono. 💙",
      "Así que nada, no cambies esa forma tan bonita de ser.",
      "Y si algún día necesitas un compañero para hacer tonterías, ya sabes dónde encontrarme. 🤭❤️"
    ],
    firma: "Con cariño, alguien que quiere conocerte más ♡"
  }
};
