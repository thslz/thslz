// Todo el texto del sitio, en los dos idiomas. Los datos salen de LinkedIn y de los posteos de X que se citan.
export const post = id => id.startsWith('http') ? id : `https://x.com/toalvarez/status/${id}`;
export const links = { x: 'https://x.com/toalvarez', linkedin: 'https://www.linkedin.com/in/tobias-alvarez', mail: 'mailto:' + ['toalvarez', 'mail.grokbot.com'].join('@') };
export const place = { zone: 'America/Argentina/Buenos_Aires' };

// Los dos carruseles: imagen, proporción, posteo de X y, si se puede probar, su sitio. Los títulos están más abajo, en el mismo orden.
export const walls = {
  work: [
    ['hi-lima', .95, '2125660072441442360'],
    ['hi-landing', 1.45, '2123811228824780899'],
    ['hi-ipo', 1.894, '2123484373777367098'],
    ['hi-chiqui', 2.056, '2117717741947814317', 'https://chiquicalculator.vercel.app'],
    ['hi-ad', 1.777, '2116196177641140344'],
    ['hi-fintech', 1, 'https://www.linkedin.com/feed/update/urn:li:ugcPost:7521922976707997698/', 'https://cripticos-lemon.vercel.app'],
    ['hi-banker', 1.777, '2115562224592773256'],
    ['hi-tv', 1.37, 'https://www.linkedin.com/feed/update/urn:li:ugcPost:7518657952803835905/'],
    ['hi-deck', 1.396, 'https://www.linkedin.com/feed/update/urn:li:ugcPost:7516579889916035073/'],
    ['hi-stack', 1, 'https://www.linkedin.com/feed/update/urn:li:activity:7515884984331661313/'],
    ['hi-agent', 1.5, 'https://www.linkedin.com/feed/update/urn:li:share:7510772610339590144/'],
    ['hi-news', 1, '2088792230618161253'],
    ['hi-bogota', 1.047, '2088713528484024660'],
    ['hi-million', 1, '2032481345083937170'],
    ['hi-meetup', 1.047, '2002437417169469942'],
    ['hi-orch', 1.777, '1962548203057737947'],
  ],
  daily: [
    ['out-lima', .85, '2125660072441442360'],
    ['out-bogota', 1.05, '2088713528484024660'],
    ['out-summer', 1.3, '2022372912355856808'],
    ['out-office', 1.3, '2002437417169469942'],
    ['out-devcon', 1.2, '1993356501944008974'],
    ['out-labit', 1, '1989341029627985984'],
    ['out-tierra', 1.3, '1842359952133738717'],
    ['out-rome', .9, '1499848135287644160'],
  ],
};
export const text = {
  es: {
    title: 'Tobias, Brand Specialist', skip: 'Saltar al contenido', tabs: ['Trabajo', 'Personal'],
    tools: { lang: 'Switch to English', sound: 'Sonido', theme: 'Modo oscuro' },
    about: { hello: '¡Hola! Soy **Brand Specialist** y hoy trabajo en Lemon, una fintech con **más de 4 millones de usuarios**.', start: 'Construyo', words: ['marcas.', 'comunidades.', 'productos.', 'campañas.', 'con IA.'], rest: ['Hice crecer comunidades de **más de 30.000 personas** en América Latina, lideré **lanzamientos de productos** y campañas de marketing, y **sumé IA** al trabajo de marketing de todos los días.', 'Vivo en internet, me obsesionan las **tecnologías emergentes** y creo firmemente en la **libertad individual** como motor del progreso humano.'] },
    work: { title: 'Algunos destacados', items: [
      ['Evento en Lima', 'Nov. 2026', 'Tres días en Perú: estudiantes de la Universidad de Lima nos presentaron sus proyectos sobre Lemon y más de 1.000 personas se anotaron al evento con la comunidad, un martes.'],
      ['Landing GTA VI', 'Nov. 2026', 'La página de la promo de Lemon por el GTA VI, diseñada y armada 100% con Claude y Framer.'],
      ['Campaña Anthropic IPO', 'Nov. 2026', 'Anthropic salió a la bolsa y ese mismo día teníamos la campaña en Lemon: una experiencia dentro de la app hecha con Claude, un sorteo que premiaba cada envío a un Claudio o una Claudia, y un video hecho con Claude, Wan 3.0 y ElevenLabs v4 por unos 29 dólares. Fue récord histórico diario en volumen operado y en usuarios únicos.'],
      ['Simulador', 'Nov. 2026', 'Chiqui Calculator simula 20.000 veces lo que queda del campeonato argentino y te dice qué resultados necesita tu equipo.'],
      ['Aviso ElevenLabs', 'Oct. 2026', 'This is not a bank, un aviso de 40 segundos para el concurso global de ElevenLabs. Música, voces y animación hechas con IA.'],
      ['Juego con IA', 'Oct. 2026', 'Crípticos, un juego de palabras hecho con IA para el stand de Lemon en el Fintech Forum. Jugaron más de 200 personas.'],
      ['Comercial con IA', 'Oct. 2026', 'El banquero, un comercial de prueba de 54 segundos sin cámara, actores ni estudio. Armado desde Claude, con Seedance para la imagen y ElevenLabs para el audio.'],
      ['Hackeé mi tele', 'Oct. 2026', 'Optimicé mi tele Philips con IA para que ande más rápido y le armé una pantalla de inicio propia, con clima en vivo, fotos y accesos directos. Todo por WiFi y sin root, con CleanYourTV. En X superó las 82.000 impresiones, los 1.200 likes y los 920 guardados.'],
      ['AI Control Deck', 'Oct. 2026', 'Convertí una stream station de Redragon en la consola de control de mis agentes de IA, con dos plugins propios sobre OpenDeck. Muestra en vivo qué está haciendo Claude, con un botón físico para aprobar permisos sin cambiar de ventana, y el estado de cada uno de mis bots de Grok Bot.'],
      ['Datos en video', 'Oct. 2026', 'Un video que muestra cuánta plata tienen invertida los usuarios de Lemon: apilada en billetes, mediría más de 5 km. Hecho con Claude.'],
      ['Agente de X a LinkedIn', 'Sept. 2026', 'Un agente propio, armado con Grok Bot, que lleva mi contenido de X a LinkedIn. Sigue mis publicaciones nuevas, escribe borradores con el tono de LinkedIn, mira las métricas de la semana y filtra los mensajes que me llegan.'],
      ['Noticias con IA', 'Ago. 2026', 'Lemon News, un canal de noticias para Perú hecho 100% con IA. Pasó los 1.000 miembros en 48 horas.'],
      ['Colombia Tech Week', 'Ago. 2026', 'Con Lemon Colombia en Bogotá, para estar cerca de la comunidad, escuchar a los usuarios en persona y seguir construyendo herramientas que le den a la gente más control y libertad sobre su plata.'],
      ['1M en Perú', 'Mar. 2026', 'La fiesta por el millón de usuarios de Lemon en Perú. Más de 4.000 anotados, el evento más convocante de la historia de Lemon.'],
      ['Meetup de fin de año', 'Dic. 2025', 'La despedida del año en la oficina de Lemon, con más de 100 personas de la comunidad. La hacemos todos los años, hace más de cinco, en cada país donde operamos: construimos el producto junto a los usuarios que impulsan la marca desde el principio.'],
      ['Hackathon', 'Sept. 2025', 'Orch, una app para controlar gastos, armada entre amigos que no programan. Segundo puesto en la categoría v0 de Aleph Hackathon.'] ] },
    wall: { see: 'Ver posteo', site: 'Probarlo', close: 'Cerrar', open: 'Abrir' },
    jobs: { title: 'Experiencia', items: [
      { id: 'lemon', name: 'Lemon', role: 'Brand Specialist', when: '2022 – hoy', where: 'Buenos Aires', roles: [
        ['Brand Specialist', 'may. 2025 – hoy', 'Marca, contenido y campañas de una app con más de 4 millones de usuarios. Además soy AI Champion del equipo: rehíce la sección Novedades de la app con v0 y Supabase, y pusimos un bot a leer X que nos manda cada mañana un resumen de lo que se dice de la marca.'],
        ['Community', 'feb. 2022 – may. 2025', 'Creé los rituales, el programa de embajadores, las giras y los eventos de la comunidad en Argentina y Perú. Sólo en 2024 hubo más de 15 eventos y un millón de mensajes.'] ] },
      { id: 'gate', name: 'Gate.io', role: 'Analista de marketing', when: '2021', where: 'Remoto, Beijing', roles: [['', 'feb. – nov. 2021', 'Marketing para uno de los principales exchanges de criptomonedas, con trading, futuros y staking.']] },
      { id: 'binfinity', name: 'Binfinity', role: 'Redes sociales', when: '2020', where: 'Remoto, Tokio', roles: [['', 'feb. – sept. 2020', 'Redes sociales de un exchange de criptomonedas.']] },
      { id: 'tgv', name: 'TGV', role: 'Analista de marketing', when: '2019 – 2022', where: 'Argentina', roles: [['', 'jul. 2019 – ene. 2022', 'Marketing para una empresa de software y consultoría, partner de Microsoft, Oracle, SAP e IBM.']] } ] },
    school: { title: 'Estudios', items: [{ id: 'uade', name: 'UADE', role: 'Licenciatura en Marketing', when: '2017 – 2021' }] },
    next: { title: 'Lo que sigue', body: 'Quiero ayudar a que Buenos Aires y Latinoamérica sean uno de los polos mundiales de la IA, como Lemon ayudó a que lo fueran en cripto.' },
    base: 'Vivo en Buenos Aires, Argentina.',
    side: { title: 'En la ruta', items: [
      ['Lima', 'Nov. 2026', 'Con King Leon, uno de los embajadores de Lemon en Perú.'],
      ['Bogotá', 'Ago. 2026', 'Colombia Tech Week, con Lemon Colombia.'],
      ['Costa Atlántica', 'Feb. 2026', 'La gira de verano por Miramar, Pinamar y Mar del Plata.'],
      ['Casa abierta', 'Dic. 2025', 'La despedida de año con más de 100 personas de la comunidad, en la oficina de Lemon.'],
      ['Devconnect', 'Nov. 2025', 'Más de 15.000 personas de todo el mundo en Buenos Aires.'],
      ['LABITCONF', 'Nov. 2025', 'Con la comunidad de Lemon, en Buenos Aires.'],
      ['Tierra del Fuego', 'Oct. 2024', 'Una charla en el sur, durante la gira de la comunidad.'],
      ['Roma', 'Mar. 2022', 'Pagando el subte con la tarjeta de Lemon.'] ] },
    daily: {
      intro: ['El mismo Tobias, fuera de la oficina.', 'De dónde vengo y a dónde me llevó la comunidad.'],
      parts: [
        { lead: 'Cómo llegué hasta acá', body: ['Estudié Marketing en UADE y en 2019 empecé como analista en TGV, una empresa de software.', 'En paralelo me metí en cripto: redes en Binfinity, un exchange de Tokio, y después marketing en Gate.io, las dos en remoto. En 2022 entré al equipo de comunidad de Lemon y desde 2025 trabajo en la marca.'], photos: [['talk', 'Tobias dando una charla en Tierra del Fuego'], ['van', 'La combi de la comunidad de Lemon camino a Mendoza']] }, ] },
    hi: '¡HOLA!',
    acts: { dance: 'Hacer que baile', read: 'Hacer que se siente a leer', juggle: 'Hacer que haga jueguitos', laptop: 'Hacer que use la notebook', lie: 'Hacer que se levante y baile' },
  },
  en: {
    title: 'Tobias, Brand Specialist', skip: 'Skip to content', tabs: ['Work', 'Daily'],
    tools: { lang: 'Cambiar a español', sound: 'Sound', theme: 'Dark mode' },
    about: { hello: 'Hello! I’m a **Brand Specialist** currently working at Lemon, a fintech with **over 4 million users**.', start: 'I build', words: ['brands.', 'communities.', 'products.', 'campaigns.', 'with AI.'], rest: ['I’ve grown communities of **over 30,000 people** across Latin America, led **product launches** and marketing campaigns, and **integrated AI** into everyday marketing workflows.', 'I’m a heavy internet user, obsessed with **emerging technologies** and a firm believer in **individual freedom** as a driving force for human progress.'] },
    work: { title: 'Some highlights', items: [
      ['Lima event', 'Nov 2026', 'Three days in Peru: students at Universidad de Lima showed us their projects about Lemon, and more than 1,000 people signed up for our community event, on a Tuesday.'],
      ['GTA VI landing', 'Nov 2026', 'The page for Lemon’s GTA VI promo, designed and built entirely with Claude and Framer.'],
      ['Anthropic IPO campaign', 'Nov 2026', 'Anthropic went public, and Lemon’s campaign was live the same day: an in-app experience built with Claude, a giveaway where every transfer to a Claudio or a Claudia counted, and a video made with Claude, Wan 3.0 and ElevenLabs v4 for about $29. It set all-time daily records for trading volume and unique users.'],
      ['Odds simulator', 'Nov 2026', 'Chiqui Calculator simulates the rest of the Argentine football season 20,000 times and tells you which results your team needs.'],
      ['ElevenLabs Ad', 'Oct 2026', 'This is not a bank, a 40-second ad for ElevenLabs’ global contest. Music, voices and animation made with AI.'],
      ['AI game', 'Oct 2026', 'Crípticos, a word game made with AI for Lemon’s stand at Fintech Forum. More than 200 people played it.'],
      ['AI commercial', 'Oct 2026', 'The banker, a 54-second test commercial with no camera, actors or studio. Made from Claude, with Seedance for the picture and ElevenLabs for the audio.'],
      ['Hacked my TV', 'Oct 2026', 'I used AI to speed up my Philips TV and build my own home screen, with live weather, photos and shortcuts. All over WiFi and without root, using CleanYourTV. On X it passed 82,000 impressions, 1,200 likes and 920 saves.'],
      ['AI Control Deck', 'Oct 2026', 'I turned a Redragon stream station into a control deck for my AI agents, with two plugins of my own on top of OpenDeck. It shows what Claude is doing in real time, with a physical button to approve permissions without switching windows, and the status of each of my Grok Bot bots.'],
      ['Data story', 'Oct 2026', 'A video that shows how much money Lemon users have invested: stacked in banknotes, it would be more than 5 km tall. Made with Claude.'],
      ['X-to-LinkedIn AI Agent', 'Sep 2026', 'My own agent, built with Grok Bot, that brings my X content to LinkedIn. It watches for new posts, writes drafts in LinkedIn’s tone, tracks weekly metrics and filters incoming messages.'],
      ['AI news', 'Aug 2026', 'Lemon News, a news channel for Peru made entirely with AI. It passed 1,000 members in 48 hours.'],
      ['Colombia Tech Week', 'Aug 2026', 'In Bogotá with Lemon Colombia, to be close to the community, listen to users in person and keep building tools that give people more control and freedom over their money.'],
      ['1M in Peru', 'Mar 2026', 'The party for Lemon’s first million users in Peru. Over 4,000 sign-ups, the biggest turnout in Lemon’s history.'],
      ['EOY Meetup', 'Dec 2025', 'Our year-end party at Lemon’s office, with more than 100 people from the community. We have done it every year for over five years, in every country where we operate, building the product with the users who have pushed the brand from the start.'],
      ['Hackathon', 'Sep 2025', 'Orch, a spend tracking app, built with friends who don’t code. Second place in the v0 track at Aleph Hackathon.'] ] },
    wall: { see: 'See post', site: 'Try it', close: 'Close', open: 'Open' },
    jobs: { title: 'Experience', items: [
      { id: 'lemon', name: 'Lemon', role: 'Brand Specialist', when: '2022 – Present', where: 'Buenos Aires', roles: [
        ['Brand Specialist', 'May 2025 – Present', 'Brand, content and campaigns for an app with over 4 million users. I’m also the team’s AI Champion: I rebuilt the app’s News section with v0 and Supabase, and we set up a bot that reads X and sends us a report every morning on what people say about the brand.'],
        ['Community', 'Feb 2022 – May 2025', 'I created the community’s rituals, ambassador program, tours and events in Argentina and Peru. In 2024 alone, over 15 events and a million messages.'] ] },
      { id: 'gate', name: 'Gate.io', role: 'Marketing Analyst', when: '2021', where: 'Remote, Beijing', roles: [['', 'Feb – Nov 2021', 'Marketing for one of the leading cryptocurrency exchanges, covering trading, futures and staking.']] },
      { id: 'binfinity', name: 'Binfinity', role: 'Social Media Specialist', when: '2020', where: 'Remote, Tokyo', roles: [['', 'Feb – Sep 2020', 'Social media for a cryptocurrency exchange.']] },
      { id: 'tgv', name: 'TGV', role: 'Marketing Analyst', when: '2019 – 2022', where: 'Argentina', roles: [['', 'Jul 2019 – Jan 2022', 'Marketing for a software and consulting company, partner of Microsoft, Oracle, SAP and IBM.']] } ] },
    school: { title: 'Education', items: [{ id: 'uade', name: 'UADE', role: 'Bachelor’s in Marketing', when: '2017 – 2021' }] },
    next: { title: 'What’s next', body: 'I want to help make Buenos Aires and Latin America one of the world’s hubs for AI, the way Lemon helped do it for crypto.' },
    base: 'Based in Buenos Aires, Argentina.',
    side: { title: 'On the road', items: [
      ['Lima', 'Nov 2026', 'With King Leon, one of Lemon’s ambassadors in Peru.'],
      ['Bogotá', 'Aug 2026', 'Colombia Tech Week, with Lemon Colombia.'],
      ['Atlantic coast', 'Feb 2026', 'The summer tour through Miramar, Pinamar and Mar del Plata.'],
      ['Open house', 'Dec 2025', 'The year-end party with more than 100 people from the community, at Lemon’s office.'],
      ['Devconnect', 'Nov 2025', 'More than 15,000 people from all over the world in Buenos Aires.'],
      ['LABITCONF', 'Nov 2025', 'With the Lemon community, in Buenos Aires.'],
      ['Tierra del Fuego', 'Oct 2024', 'A talk in the far south, during the community tour.'],
      ['Rome', 'Mar 2022', 'Paying for the subway with the Lemon card.'] ] },
    daily: {
      intro: ['Same Tobias, out of the office.', 'Where I come from, and where the community has taken me.'],
      parts: [
        { lead: 'How I got here', body: ['I studied Marketing at UADE and started out in 2019 as an analyst at TGV, a software company.', 'Crypto came in parallel: social media at Binfinity, an exchange in Tokyo, then marketing at Gate.io, both remote. In 2022 I joined the community team at Lemon, and since 2025 I work on the brand.'], photos: [['talk', 'Tobias giving a talk in Tierra del Fuego'], ['van', 'The Lemon community van on its way to Mendoza']] }, ] },
    hi: 'HELLO!',
    acts: { dance: 'Make him dance', read: 'Make him sit down and read', juggle: 'Make him juggle the ball', laptop: 'Make him use the laptop', lie: 'Make him get up and dance' },
  },
};
