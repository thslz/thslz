// Todo el texto del sitio, en los dos idiomas. Presentación, experiencia y estudios son reales; el resto es de ejemplo por ahora.
export const links = { telegram: 'https://t.me/txbiasz', github: 'https://github.com/thslz', linkedin: 'https://www.linkedin.com/in/tobias-alvarez' };
export const stack = ['figma', 'framer', 'claude', 'github', 'supabase', 'vercel', 'html5', 'javascript'];
export const place = { zone: 'America/Argentina/Buenos_Aires' };

export const text = {
  es: {
    title: 'Tobias', skip: 'Saltar al contenido', tabs: ['Trabajo', 'Personal'],
    tools: { lang: 'Switch to English', sound: 'Sonido', theme: 'Modo oscuro' },
    about: ['Trabajo en la marca de Lemon, en el cruce entre finanzas, tecnología y libertad individual.', 'Creo que la libertad es la base de todo lo que vale la pena construir. No es un privilegio, es un derecho, y la tecnología es la herramienta más poderosa que tuvimos para reclamarla.', 'No terminé acá de casualidad. Lo fui a buscar.'],
    work: { title: 'Trabajo', open: 'Ver proyecto', items: [
      { name: 'Proyecto principal', kind: 'Tipo de proyecto / Cliente' },
      { name: 'Segundo proyecto', kind: 'Tipo de proyecto / Cliente' },
      { name: 'Tercer proyecto', kind: 'Tipo de proyecto / Cliente' } ] },
    side: { title: 'Proyectos personales', hint: 'Elegí uno, o', shuffle: 'Sorpresa', back: 'Volver', items: [
      { name: 'Memory card', text: 'Un proyecto tuyo que quieras guardar acá.' },
      { name: 'Pelota', text: 'Otro proyecto, contado en una o dos líneas.' },
      { name: 'Polaroid', text: 'Algo que hiciste sólo porque te divertía.' } ] },
    jobs: { title: 'Experiencia', items: [
      ['Lemon', 'Brand Specialist', '2025 – hoy'], ['Lemon', 'Community', '2022 – 2025'], ['Gate.io', 'Analista de marketing', '2021'],
      ['Binfinity', 'Redes sociales', '2020'], ['TGV', 'Analista de marketing', '2019 – 2022'] ] },
    school: { title: 'Estudios', items: [['UADE', 'Licenciatura en Marketing', '2017 – 2021']] },
    writing: { title: 'Publicaciones', items: [
      ['Una nota, un hilo o un video tuyo', 'Año'], ['Otra cosa que hayas publicado', 'Año'], ['Y una más', 'Año'] ] },
    stack: { title: 'Herramientas', graph: 'Actividad en GitHub', pending: 'Falta conectar' },
    daily: {
      intro: ['El mismo Tobias, fuera del trabajo.', 'Acá contás quién sos cuando cerrás la compu: qué hacés, qué te gusta y con qué te enganchás.'],
      parts: [
        { lead: 'Cómo llegué hasta acá.', body: ['Estudié Marketing en UADE y en 2019 empecé como analista en TGV, una empresa de software.', 'En paralelo me metí en cripto: redes en Binfinity, un exchange de Tokio, y después marketing en Gate.io, las dos en remoto. En 2022 entré al equipo de comunidad de Lemon y desde 2025 trabajo en la marca.'], photos: 1 },
        { lead: 'Un día normal.', body: ['Cómo arranca, qué viene después y cómo termina. Los detalles chicos son los que hacen que se note que sos vos.'], photos: 2 },
        { lead: 'Por qué juego a la pelota.', body: ['O el hobby que sea. Qué te da, y qué tiene que ver con cómo trabajás.'], photos: 1 } ],
      photo: 'Foto' },
    acts: { dance: 'Hacer que baile', juggle: 'Hacer que haga jueguitos', laptop: 'Hacer que use la notebook' },
    sample: 'Proyectos, publicaciones, herramientas y parte de Personal son de ejemplo.',
  },
  en: {
    title: 'Tobias', skip: 'Skip to content', tabs: ['Work', 'Daily'],
    tools: { lang: 'Cambiar a español', sound: 'Sound', theme: 'Dark mode' },
    about: ['I work on the Lemon brand, at the intersection of finance, technology and individual freedom.', 'I believe freedom is the foundation of everything worth building. It isn’t a privilege, it’s a right, and technology is the most powerful tool we’ve ever had to claim it.', 'I didn’t just happen to end up here. I went looking for it.'],
    work: { title: 'Work', open: 'View project', items: [
      { name: 'Main project', kind: 'Type of project / Client' },
      { name: 'Second project', kind: 'Type of project / Client' },
      { name: 'Third project', kind: 'Type of project / Client' } ] },
    side: { title: 'Side projects', hint: 'Pick one, or', shuffle: 'Surprise me', back: 'Back', items: [
      { name: 'Memory card', text: 'A project of yours worth saving here.' },
      { name: 'Football', text: 'Another project, told in a line or two.' },
      { name: 'Polaroid', text: 'Something you made just for fun.' } ] },
    jobs: { title: 'Experience', items: [
      ['Lemon', 'Brand Specialist', '2025 – Present'], ['Lemon', 'Community', '2022 – 2025'], ['Gate.io', 'Marketing Analyst', '2021'],
      ['Binfinity', 'Social Media Specialist', '2020'], ['TGV', 'Marketing Analyst', '2019 – 2022'] ] },
    school: { title: 'Education', items: [['UADE', 'Bachelor’s degree in Marketing', '2017 – 2021']] },
    writing: { title: 'Writing', items: [
      ['An article, thread or video of yours', 'Year'], ['Something else you published', 'Year'], ['And one more', 'Year'] ] },
    stack: { title: 'Tools', graph: 'GitHub activity', pending: 'Not connected yet' },
    daily: {
      intro: ['Same Tobias, off the clock.', 'This is where you say who you are once the laptop closes: what you do, what you like, what you get hooked on.'],
      parts: [
        { lead: 'How I got here.', body: ['I studied Marketing at UADE and started out in 2019 as an analyst at TGV, a software company.', 'Crypto came in parallel: social media at Binfinity, an exchange in Tokyo, then marketing at Gate.io, both remote. In 2022 I joined the community team at Lemon, and since 2025 I work on the brand.'], photos: 1 },
        { lead: 'A normal day.', body: ['How it starts, what comes next and how it ends. The small details are what make it sound like you.'], photos: 2 },
        { lead: 'Why I play football.', body: ['Or whatever the hobby is. What it gives you, and what it has to do with how you work.'], photos: 1 } ],
      photo: 'Photo' },
    acts: { dance: 'Make him dance', juggle: 'Make him juggle the ball', laptop: 'Make him use the laptop' },
    sample: 'Projects, writing, tools and part of Daily are sample text.',
  },
};
