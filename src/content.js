// Todo el texto del sitio, en los dos idiomas. Lo de trabajo y personal es de ejemplo por ahora.
export const links = { telegram: 'https://t.me/txbiasz', github: 'https://github.com/thslz' };
export const stack = ['figma', 'framer', 'claude', 'github', 'supabase', 'vercel', 'html5', 'javascript'];
export const place = { zone: 'America/Argentina/Buenos_Aires', es: 'Argentina', en: 'Argentina' };

export const text = {
  es: {
    title: 'Tobias', skip: 'Saltar al contenido', tabs: ['Trabajo', 'Personal'],
    tools: { lang: 'Switch to English', sound: 'Sonido', theme: 'Modo oscuro' },
    hello: '¡Hola, soy Tobias!', role: 'Acá va una frase corta que diga qué hago y para quién.',
    bio: 'Vivo en Argentina. En este párrafo contás dónde trabajás, en qué tipo de proyectos te metés y qué te gusta resolver. Tres líneas, no más.',
    cta: ['Hablemos', 'Ver proyectos'],
    work: { title: 'Trabajo', open: 'Ver proyecto', items: [
      { name: 'Proyecto principal', kind: 'Tipo de proyecto / Cliente' },
      { name: 'Segundo proyecto', kind: 'Tipo de proyecto / Cliente' },
      { name: 'Tercer proyecto', kind: 'Tipo de proyecto / Cliente' } ] },
    side: { title: 'Proyectos personales', hint: 'Elegí uno, o', shuffle: 'Sorpresa', back: 'Volver', items: [
      { name: 'Memory card', text: 'Un proyecto tuyo que quieras guardar acá.' },
      { name: 'Pelota', text: 'Otro proyecto, contado en una o dos líneas.' },
      { name: 'Polaroid', text: 'Algo que hiciste sólo porque te divertía.' } ] },
    jobs: { title: 'Experiencia', items: [
      ['Empresa actual', 'Tu puesto', 'Actualidad'], ['Empresa anterior', 'Tu puesto', 'Años'], ['Primera empresa', 'Tu puesto', 'Años'] ] },
    writing: { title: 'Publicaciones', items: [
      ['Una nota, un hilo o un video tuyo', 'Año'], ['Otra cosa que hayas publicado', 'Año'], ['Y una más', 'Año'] ] },
    stack: { title: 'Herramientas', graph: 'Actividad en GitHub', pending: 'Falta conectar' },
    daily: {
      intro: ['El mismo Tobias, fuera del trabajo.', 'Acá contás quién sos cuando cerrás la compu: qué hacés, qué te gusta y con qué te enganchás.'],
      parts: [
        { lead: 'Cómo llegué hasta acá.', body: ['Contá el principio: qué querías ser y qué terminó pasando.', 'Después, el camino hasta tu trabajo de hoy, en dos o tres párrafos cortos.'], photos: 1 },
        { lead: 'Un día normal.', body: ['Cómo arranca, qué viene después y cómo termina. Los detalles chicos son los que hacen que se note que sos vos.'], photos: 2 },
        { lead: 'Por qué juego a la pelota.', body: ['O el hobby que sea. Qué te da, y qué tiene que ver con cómo trabajás.'], photos: 1 } ],
      photo: 'Foto' },
    poke: 'Tocame', acts: { dance: 'hacer que baile', juggle: 'hacer que haga jueguitos', laptop: 'hacer que use la notebook', wave: 'hacer que salude' },
    sample: 'Los textos de trabajo y personal son de ejemplo.',
  },
  en: {
    title: 'Tobias', skip: 'Skip to content', tabs: ['Work', 'Daily'],
    tools: { lang: 'Cambiar a español', sound: 'Sound', theme: 'Dark mode' },
    hello: 'Hey, I’m Tobias!', role: 'A short line goes here that says what I do and who it’s for.',
    bio: 'Based in Argentina. This paragraph says where you work, what kind of projects you take on and what you like solving. Three lines, no more.',
    cta: ['Let’s talk', 'See projects'],
    work: { title: 'Work', open: 'View project', items: [
      { name: 'Main project', kind: 'Type of project / Client' },
      { name: 'Second project', kind: 'Type of project / Client' },
      { name: 'Third project', kind: 'Type of project / Client' } ] },
    side: { title: 'Side projects', hint: 'Pick one, or', shuffle: 'Surprise me', back: 'Back', items: [
      { name: 'Memory card', text: 'A project of yours worth saving here.' },
      { name: 'Football', text: 'Another project, told in a line or two.' },
      { name: 'Polaroid', text: 'Something you made just for fun.' } ] },
    jobs: { title: 'Experience', items: [
      ['Current company', 'Your role', 'Present'], ['Previous company', 'Your role', 'Years'], ['First company', 'Your role', 'Years'] ] },
    writing: { title: 'Writing', items: [
      ['An article, thread or video of yours', 'Year'], ['Something else you published', 'Year'], ['And one more', 'Year'] ] },
    stack: { title: 'Tools', graph: 'GitHub activity', pending: 'Not connected yet' },
    daily: {
      intro: ['Same Tobias, off the clock.', 'This is where you say who you are once the laptop closes: what you do, what you like, what you get hooked on.'],
      parts: [
        { lead: 'How I got here.', body: ['Tell the beginning: what you wanted to be and what happened instead.', 'Then the road to your job today, in two or three short paragraphs.'], photos: 1 },
        { lead: 'A normal day.', body: ['How it starts, what comes next and how it ends. The small details are what make it sound like you.'], photos: 2 },
        { lead: 'Why I play football.', body: ['Or whatever the hobby is. What it gives you, and what it has to do with how you work.'], photos: 1 } ],
      photo: 'Photo' },
    poke: 'Tap me', acts: { dance: 'make him dance', juggle: 'make him juggle the ball', laptop: 'make him use the laptop', wave: 'make him wave' },
    sample: 'Work and daily copy is sample text.',
  },
};
