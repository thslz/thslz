// Todo el texto del sitio, en los dos idiomas. Los datos salen de LinkedIn y de los posteos de X que se citan.
export const post = id => `https://x.com/toalvarez/status/${id}`;
export const links = { x: 'https://x.com/toalvarez', linkedin: 'https://www.linkedin.com/in/tobias-alvarez', mail: 'mailto:' + ['toalvarez', 'mail.grokbot.com'].join('@') };
export const place = { zone: 'America/Argentina/Buenos_Aires' };

// Imágenes de la pared de proyectos personales: archivo, proporción y a qué proyecto de `side` pertenece.
export const shots = [
  ['side-cup', 0.800, 0],
  ['side-ad', 1.777, 2],
  ['side-orch', 1.000, 4],
  ['side-chiqui', 2.056, 1],
  ['side-banker', 1.777, 3],
  ['side-trophy', 0.813, 0],
  ['side-orch-app', 0.679, 4],
  ['side-window', 1.777, 3],
  ['side-team', 1.756, 1],
  ['side-orch-desk', 1.777, 4],
];
export const text = {
  es: {
    title: 'Tobias, Brand Specialist', skip: 'Saltar al contenido', tabs: ['Trabajo', 'Personal'],
    tools: { lang: 'Switch to English', sound: 'Sonido', theme: 'Modo oscuro' },
    about: { hello: '¡Hola! Soy **Brand Specialist** y hoy trabajo en Lemon, una fintech con **más de 4 millones de usuarios**.', start: 'Construyo', words: ['marcas.', 'comunidades.', 'productos.', 'campañas.', 'con IA.'], rest: ['Hice crecer comunidades de **más de 30.000 personas** en América Latina, lideré **lanzamientos de productos** y campañas de marketing, y **sumé IA** al trabajo de marketing de todos los días.', 'Vivo en internet, me obsesionan las **tecnologías emergentes** y creo firmemente en la **libertad individual** como motor del progreso humano.'] },
    work: { title: 'Lo que construí', labels: ['Problema', 'Qué hice', 'Resultado'], items: [
      { name: 'IA en producción', kind: 'Lemon, AI Champion', story: ['Seguir lo que se dice de la marca y responderle a la comunidad es un trabajo que no termina nunca.', 'Pusimos a Grok Bot a leer X y a mandarnos un resumen diario con sentimiento, feedback, ideas y rendimiento de los contenidos. También rehíce la sección Novedades de la app con v0 y Supabase.', 'Novedades funciona en Argentina, Perú y Colombia. Lemon News, un canal hecho 100% con IA para Perú, pasó los 1.000 miembros en 48 horas.'],
        links: [['Novedades', '1966523823060140404', 'news'], ['Lemon News', '2088792230618161253', 'lemon-news'], ['Una landing en 15 minutos', '2123811228824780899', 'landing']] },
      { name: 'Una comunidad de más de 30.000', kind: 'Lemon, 2022 – 2025', story: ['Lemon tenía usuarios, pero no un lugar donde se encontraran.', 'Creé los rituales, el programa de embajadores y los eventos, con giras desde Tierra del Fuego hasta Lima.', 'Más de 30.000 personas entre Argentina y Perú. Sólo en 2024 hubo más de 15 eventos y un millón de mensajes.'],
        links: [['Tierra del Fuego', '1842359952133738717', 'tierra'], ['Lima, más de 1.000 anotados', '2125660072441442360', 'lima'], ['Devcon, Buenos Aires', '1993356501944008974', 'devcon']] },
      { name: 'Marca en un producto masivo', kind: 'Lemon, 2025 – hoy', story: ['Las finanzas y la cripto suelen sonar lejanas para la mayoría.', 'Cuento el producto con situaciones de todos los días: pagar el subte en Roma, en Buenos Aires y en Nueva York, o un aviso hecho con IA que se llama This is not a bank.', 'Una sola marca para más de 4 millones de usuarios.'],
        links: [['El subte en Roma', '1499848135287644160', 'subway'], ['This is not a bank', '2116196177641140344', 'bank'], ['La tarjeta virtual', '2107496385297969180', 'card']] } ] },
    best: { title: 'Trabajo excepcional', items: [
      ['Salí segundo en la categoría v0 de Aleph Hackathon con Orch, una app para controlar gastos que armamos entre amigos que no programan.', '2025', '1962548203057737947'],
      ['Llevé a la comunidad de Lemon a Forbes Argentina, con más de 50 pagos por día en Bitcoin dentro de su grupo de Telegram.', '2023', '1721600512561164550'],
      ['Hice crecer ese grupo hasta estar entre los 4 más activos en español del mundo, según Combot.', '2023', '1676331689377685508'] ] },
    jobs: { title: 'Experiencia', items: [
      { id: 'lemon', name: 'Lemon', role: 'Brand Specialist', when: '2022 – hoy', where: 'Buenos Aires', roles: [
        ['Brand Specialist', 'may. 2025 – hoy', 'Marca, contenido y campañas de una app con más de 4 millones de usuarios. Además soy AI Champion del equipo.'],
        ['Community', 'feb. 2022 – may. 2025', 'Comunidad en Argentina y Perú: rituales, embajadores, giras y eventos.'] ] },
      { id: 'gate', name: 'Gate.io', role: 'Analista de marketing', when: '2021', where: 'Remoto, Beijing', roles: [['', 'feb. – nov. 2021', 'Marketing para uno de los principales exchanges de criptomonedas, con trading, futuros y staking.']] },
      { id: 'binfinity', name: 'Binfinity', role: 'Redes sociales', when: '2020', where: 'Remoto, Tokio', roles: [['', 'feb. – sept. 2020', 'Redes sociales de un exchange de criptomonedas.']] },
      { id: 'tgv', name: 'TGV', role: 'Analista de marketing', when: '2019 – 2022', where: 'Argentina', roles: [['', 'jul. 2019 – ene. 2022', 'Marketing para una empresa de software y consultoría, partner de Microsoft, Oracle, SAP e IBM.']] } ] },
    school: { title: 'Estudios', items: [{ id: 'uade', name: 'UADE', role: 'Licenciatura en Marketing', when: '2017 – 2021' }] },
    next: { title: 'Lo que sigue', body: 'Quiero ayudar a que Buenos Aires y Latinoamérica sean uno de los polos mundiales de la IA, como Lemon ayudó a que lo fueran en cripto.' },
    base: 'Vivo en Buenos Aires, Argentina.',
    side: { title: 'Proyectos personales', see: 'Ver en X', close: 'Cerrar', open: 'Abrir', items: [
      { name: 'La app del torneo', text: 'Una mini-app para seguir el torneo de fútbol interno de Lemon: equipos, fixture y goleadores.', post: '2102488546158236130' },
      { name: 'Chiqui Calculator', text: 'Simula 20.000 veces lo que queda del campeonato argentino y te dice qué resultados necesita tu equipo.', post: '2117717741947814317' },
      { name: 'This is not a bank', text: 'Mi aviso para el concurso de ElevenLabs. Voz, jingle y video hechos con IA.', post: '2116196177641140344' },
      { name: 'El banquero', text: 'Un corto armado desde Claude, con Seedance para la imagen y ElevenLabs para todo el audio.', post: '2115562224592773256' },
      { name: 'Orch', text: 'App para controlar gastos. Segundo puesto en la categoría v0 de Aleph Hackathon 2025.', post: '1962548203057737947' } ] },
    daily: {
      intro: ['El mismo Tobias, fuera del trabajo.', 'De dónde vengo y qué construyo por mi cuenta.'],
      parts: [
        { lead: 'Cómo llegué hasta acá.', body: ['Estudié Marketing en UADE y en 2019 empecé como analista en TGV, una empresa de software.', 'En paralelo me metí en cripto: redes en Binfinity, un exchange de Tokio, y después marketing en Gate.io, las dos en remoto. En 2022 entré al equipo de comunidad de Lemon y desde 2025 trabajo en la marca.'], photos: [['talk', 'Tobias dando una charla en Tierra del Fuego'], ['van', 'La combi de la comunidad de Lemon camino a Mendoza']] }, ] },
    acts: { dance: 'Hacer que baile', walk: 'Hacer que baile', juggle: 'Hacer que haga jueguitos', laptop: 'Hacer que use la notebook', lie: 'Hacer que se levante y baile' },
  },
  en: {
    title: 'Tobias, Brand Specialist', skip: 'Skip to content', tabs: ['Work', 'Daily'],
    tools: { lang: 'Cambiar a español', sound: 'Sound', theme: 'Dark mode' },
    about: { hello: 'Hello! I’m a **Brand Specialist** currently working at Lemon, a fintech with **over 4 million users**.', start: 'I build', words: ['brands.', 'communities.', 'products.', 'campaigns.', 'with AI.'], rest: ['I’ve grown communities of **over 30,000 people** across Latin America, led **product launches** and marketing campaigns, and **integrated AI** into everyday marketing workflows.', 'I’m a heavy internet user, obsessed with **emerging technologies** and a firm believer in **individual freedom** as a driving force for human progress.'] },
    work: { title: 'What I’ve built', labels: ['Problem', 'What I did', 'Result'], items: [
      { name: 'AI in production', kind: 'Lemon, AI Champion', story: ['Following what people say about the brand, and answering them, is work that never stops.', 'We set up Grok Bot to read X and send us a daily report on sentiment, feedback, ideas and content performance. I also rebuilt the app’s News section with v0 and Supabase.', 'News is live in Argentina, Peru and Colombia. Lemon News, a channel for Peru made entirely with AI, passed 1,000 members in 48 hours.'],
        links: [['News section', '1966523823060140404', 'news'], ['Lemon News', '2088792230618161253', 'lemon-news'], ['A landing in 15 minutes', '2123811228824780899', 'landing']] },
      { name: 'A community of over 30,000', kind: 'Lemon, 2022 – 2025', story: ['Lemon had users, but no place for them to meet.', 'I created the rituals, the ambassador program and the events, with tours from Tierra del Fuego to Lima.', 'More than 30,000 people across Argentina and Peru. In 2024 alone, over 15 events and a million messages.'],
        links: [['Tierra del Fuego', '1842359952133738717', 'tierra'], ['Lima, 1,000+ sign-ups', '2125660072441442360', 'lima'], ['Devcon, Buenos Aires', '1993356501944008974', 'devcon']] },
      { name: 'Brand for a mass-market product', kind: 'Lemon, 2025 – Present', story: ['Finance and crypto feel distant to most people.', 'I explain the product through everyday moments: paying for the subway in Rome, Buenos Aires and New York, or an AI-made ad called This is not a bank.', 'One brand for over 4 million users.'],
        links: [['The subway in Rome', '1499848135287644160', 'subway'], ['This is not a bank', '2116196177641140344', 'bank'], ['The virtual card', '2107496385297969180', 'card']] } ] },
    best: { title: 'Exceptional work', items: [
      ['I took second place in the v0 track at Aleph Hackathon with Orch, a spend tracking app built with friends who don’t code.', '2025', '1962548203057737947'],
      ['I got Lemon’s community into Forbes Argentina, with more than 50 Bitcoin payments a day inside its Telegram group.', '2023', '1721600512561164550'],
      ['I grew that group into one of the top 4 in Spanish worldwide, according to Combot.', '2023', '1676331689377685508'] ] },
    jobs: { title: 'Experience', items: [
      { id: 'lemon', name: 'Lemon', role: 'Brand Specialist', when: '2022 – Present', where: 'Buenos Aires', roles: [
        ['Brand Specialist', 'May 2025 – Present', 'Brand, content and campaigns for an app with over 4 million users. I’m also the team’s AI Champion.'],
        ['Community', 'Feb 2022 – May 2025', 'Community in Argentina and Peru: rituals, ambassadors, tours and events.'] ] },
      { id: 'gate', name: 'Gate.io', role: 'Marketing Analyst', when: '2021', where: 'Remote, Beijing', roles: [['', 'Feb – Nov 2021', 'Marketing for one of the leading cryptocurrency exchanges, covering trading, futures and staking.']] },
      { id: 'binfinity', name: 'Binfinity', role: 'Social Media Specialist', when: '2020', where: 'Remote, Tokyo', roles: [['', 'Feb – Sep 2020', 'Social media for a cryptocurrency exchange.']] },
      { id: 'tgv', name: 'TGV', role: 'Marketing Analyst', when: '2019 – 2022', where: 'Argentina', roles: [['', 'Jul 2019 – Jan 2022', 'Marketing for a software and consulting company, partner of Microsoft, Oracle, SAP and IBM.']] } ] },
    school: { title: 'Education', items: [{ id: 'uade', name: 'UADE', role: 'Bachelor’s in Marketing', when: '2017 – 2021' }] },
    next: { title: 'What’s next', body: 'I want to help make Buenos Aires and Latin America one of the world’s hubs for AI, the way Lemon helped do it for crypto.' },
    base: 'Based in Buenos Aires, Argentina.',
    side: { title: 'Side projects', see: 'See on X', close: 'Close', open: 'Open', items: [
      { name: 'The tournament app', text: 'A mini-app to follow Lemon’s internal football tournament: teams, fixtures and top scorers.', post: '2102488546158236130' },
      { name: 'Chiqui Calculator', text: 'Simulates the rest of the Argentine football season 20,000 times and tells you which results your team needs.', post: '2117717741947814317' },
      { name: 'This is not a bank', text: 'My entry for the ElevenLabs ad contest. Voice, jingle and video made with AI.', post: '2116196177641140344' },
      { name: 'The banker', text: 'A short film made from Claude, with Seedance for the picture and ElevenLabs for all the audio.', post: '2115562224592773256' },
      { name: 'Orch', text: 'A spend tracking app. Second place in the v0 track at Aleph Hackathon 2025.', post: '1962548203057737947' } ] },
    daily: {
      intro: ['Same Tobias, off the clock.', 'Where I come from, and what I build on my own.'],
      parts: [
        { lead: 'How I got here.', body: ['I studied Marketing at UADE and started out in 2019 as an analyst at TGV, a software company.', 'Crypto came in parallel: social media at Binfinity, an exchange in Tokyo, then marketing at Gate.io, both remote. In 2022 I joined the community team at Lemon, and since 2025 I work on the brand.'], photos: [['talk', 'Tobias giving a talk in Tierra del Fuego'], ['van', 'The Lemon community van on its way to Mendoza']] }, ] },
    acts: { dance: 'Make him dance', walk: 'Make him dance', juggle: 'Make him juggle the ball', laptop: 'Make him use the laptop', lie: 'Make him get up and dance' },
  },
};
