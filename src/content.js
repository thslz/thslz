// Todo el texto del sitio, en los dos idiomas. Las capturas de los casos y parte de Personal todavía son de ejemplo.
export const links = { x: 'https://x.com/toalvarez', linkedin: 'https://www.linkedin.com/in/tobias-alvarez', mail: 'mailto:' + ['alvarez.toba', 'gmail.com'].join('@') };
export const place = { zone: 'America/Argentina/Buenos_Aires' };

export const text = {
  es: {
    title: 'Tobias, Brand Specialist', skip: 'Saltar al contenido', tabs: ['Trabajo', 'Personal'],
    tools: { lang: 'Switch to English', sound: 'Sonido', theme: 'Modo oscuro' },
    about: { start: 'Soy Brand Specialist en Lemon, una app de cripto con más de 4 millones de usuarios. Construyo', words: ['marca', 'comunidad', 'con IA'], rest: ['Armé una comunidad de más de 15.000 personas en Argentina y Perú, y uso IA en producción para el marketing de todos los días.'] },
    work: { title: 'Trabajo', labels: ['Problema', 'Qué hice', 'Resultado'], items: [
      { name: 'IA en producción', kind: 'Lemon, AI Champion', story: ['Seguir la conversación sobre la marca y responderle a la comunidad es un trabajo de todos los días.', 'Armé un sistema con IA que sigue la conversación en X y resuelve tareas repetidas de community.', 'Es parte de la operación diaria del equipo.'] },
      { name: 'Una comunidad, de cero a más de 15.000', kind: 'Lemon, 2022 – 2025', story: ['Lemon tenía usuarios, pero no un lugar donde se encontraran.', 'Creé los rituales, el programa de embajadores y los eventos que le dieron a la gente un motivo para volver.', 'Más de 15.000 personas entre Argentina y Perú.'] },
      { name: 'Marca en un producto masivo', kind: 'Lemon, 2025 – hoy', story: ['Las finanzas y la cripto suelen sonar lejanas para la mayoría.', 'Trabajo en la marca y las campañas, con lo que aprendí de tres años hablando con la comunidad.', 'Una sola marca para más de 4 millones de usuarios.'] } ] },
    best: { title: 'Trabajo excepcional', items: ['Llevé la comunidad de Lemon de cero a más de 15.000 personas en dos países.', 'Puse IA a trabajar en producción, en la operación diaria de marketing.', 'Pasé de comunidad a marca en la misma empresa, y llevé conmigo lo que la gente me había contado.'] },
    jobs: { title: 'Experiencia', items: [
      ['Lemon', 'Brand Specialist', '2025 – hoy'], ['Lemon', 'Community', '2022 – 2025'], ['Gate.io', 'Analista de marketing', '2021'],
      ['Binfinity', 'Redes sociales', '2020'], ['TGV', 'Analista de marketing', '2019 – 2022'] ] },
    school: { title: 'Estudios', items: [['UADE', 'Licenciatura en Marketing', '2017 – 2021']] },
    next: { title: 'Lo que sigue', body: 'Quiero ayudar a que Buenos Aires y Latinoamérica sean uno de los polos mundiales de la IA, como Lemon ayudó a que lo fueran en cripto.' },
    base: 'Vivo en Buenos Aires · Abierto a mudarme (NYC / SF)',
    side: { title: 'Proyectos personales', hint: 'Elegí uno, o', shuffle: 'Sorpresa', back: 'Volver', items: [
      { name: 'Memory card', text: 'Un proyecto tuyo que quieras guardar acá.' },
      { name: 'Pelota', text: 'Otro proyecto, contado en una o dos líneas.' },
      { name: 'Polaroid', text: 'Algo que hiciste sólo porque te divertía.' } ] },
    daily: {
      intro: ['El mismo Tobias, fuera del trabajo.', 'Acá contás quién sos cuando cerrás la compu: qué hacés, qué te gusta y con qué te enganchás.'],
      parts: [
        { lead: 'Cómo llegué hasta acá.', body: ['Estudié Marketing en UADE y en 2019 empecé como analista en TGV, una empresa de software.', 'En paralelo me metí en cripto: redes en Binfinity, un exchange de Tokio, y después marketing en Gate.io, las dos en remoto. En 2022 entré al equipo de comunidad de Lemon y desde 2025 trabajo en la marca.'], photos: 1 },
        { lead: 'Un día normal.', body: ['Cómo arranca, qué viene después y cómo termina. Los detalles chicos son los que hacen que se note que sos vos.'], photos: 2 },
        { lead: 'Por qué juego a la pelota.', body: ['O el hobby que sea. Qué te da, y qué tiene que ver con cómo trabajás.'], photos: 1 } ],
      photo: 'Foto' },
    acts: { dance: 'Hacer que baile', juggle: 'Hacer que haga jueguitos', laptop: 'Hacer que use la notebook', lie: 'Hacer que se levante y baile' },
  },
  en: {
    title: 'Tobias, Brand Specialist', skip: 'Skip to content', tabs: ['Work', 'Daily'],
    tools: { lang: 'Cambiar a español', sound: 'Sound', theme: 'Dark mode' },
    about: { start: 'I’m a Brand Specialist at Lemon, a crypto app with over 4 million users. I build', words: ['brands', 'communities', 'with AI'], rest: ['I grew a community of more than 15,000 people across Argentina and Peru, and I run AI in production for day-to-day marketing.'] },
    work: { title: 'Work', labels: ['Problem', 'What I did', 'Result'], items: [
      { name: 'AI in production', kind: 'Lemon, AI Champion', story: ['Following what people say about the brand, and answering them, is work that never stops.', 'I built an AI system that follows the conversation on X and handles repeated community tasks.', 'It’s part of how the team works every day.'] },
      { name: 'A community, from zero to over 15,000', kind: 'Lemon, 2022 – 2025', story: ['Lemon had users, but no place for them to meet.', 'I created the rituals, the ambassador program and the events that gave people a reason to come back.', 'More than 15,000 people across Argentina and Peru.'] },
      { name: 'Brand for a mass-market product', kind: 'Lemon, 2025 – Present', story: ['Finance and crypto feel distant to most people.', 'I work on the brand and its campaigns, using what I learned from three years of talking to the community.', 'One brand for over 4 million users.'] } ] },
    best: { title: 'Exceptional work', items: ['I took Lemon’s community from zero to more than 15,000 people in two countries.', 'I put AI to work in production, inside the daily marketing operation.', 'I moved from community to brand at the same company, and brought what people had told me along.'] },
    jobs: { title: 'Experience', items: [
      ['Lemon', 'Brand Specialist', '2025 – Present'], ['Lemon', 'Community', '2022 – 2025'], ['Gate.io', 'Marketing Analyst', '2021'],
      ['Binfinity', 'Social Media Specialist', '2020'], ['TGV', 'Marketing Analyst', '2019 – 2022'] ] },
    school: { title: 'Education', items: [['UADE', 'Bachelor’s degree in Marketing', '2017 – 2021']] },
    next: { title: 'What’s next', body: 'I want to help make Buenos Aires and Latin America one of the world’s hubs for AI, the way Lemon helped do it for crypto.' },
    base: 'Based in Buenos Aires · Open to relocation (NYC / SF)',
    side: { title: 'Side projects', hint: 'Pick one, or', shuffle: 'Surprise me', back: 'Back', items: [
      { name: 'Memory card', text: 'A project of yours worth saving here.' },
      { name: 'Football', text: 'Another project, told in a line or two.' },
      { name: 'Polaroid', text: 'Something you made just for fun.' } ] },
    daily: {
      intro: ['Same Tobias, off the clock.', 'This is where you say who you are once the laptop closes: what you do, what you like, what you get hooked on.'],
      parts: [
        { lead: 'How I got here.', body: ['I studied Marketing at UADE and started out in 2019 as an analyst at TGV, a software company.', 'Crypto came in parallel: social media at Binfinity, an exchange in Tokyo, then marketing at Gate.io, both remote. In 2022 I joined the community team at Lemon, and since 2025 I work on the brand.'], photos: 1 },
        { lead: 'A normal day.', body: ['How it starts, what comes next and how it ends. The small details are what make it sound like you.'], photos: 2 },
        { lead: 'Why I play football.', body: ['Or whatever the hobby is. What it gives you, and what it has to do with how you work.'], photos: 1 } ],
      photo: 'Photo' },
    acts: { dance: 'Make him dance', juggle: 'Make him juggle the ball', laptop: 'Make him use the laptop', lie: 'Make him get up and dance' },
  },
};
