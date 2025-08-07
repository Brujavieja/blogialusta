import express from 'express';

const router = express.Router();

// UUSI POSTAUS
// kirjoita
router.get('/', (req, res) => {
    res.render('index', { writePost: 'Kirjoita blogiteksti' });
});
// julkaise                     
router.post('/all-post', (req, res) => { 
    const { title, content } = req.body;
    const id = Date.now().toString();
    res.locals.posts.push({ id, title, content });
    res.render('allPost', { message: 'Blogiteksti julkaistu!', posts: res.locals.posts });
});

// NÄYTÄ KAIKKI POSTAUKSET 
router.get('/all-post', (req, res) => {
  res.render('allPost', {message: '', posts: res.locals.posts});
});

// MUOKKAA POSTAUSTA
// julkaise muokattu postaus
router.get('/edit/:id', (req, res) => {
  const post = res.locals.posts.find(p => p.id === req.params.id);
  if (!post) return res.status(404).send('Postausta ei löytynyt');
  res.render('editPosts', { post });
});
// käsittele muokkauslomake
router.post('/edit/:id', (req, res) => {
  const post = res.locals.posts.find(p => p.id === req.params.id);
  if (!post) return res.status(404).send('Postausta ei löytynyt');
  const { title, content } = req.body;
  post.title = title;
  post.content = content;
  res.render('allPost', { message: 'Blogiteksti päivitetty!', posts: res.locals.posts });
});

// poista postaus
router.post('/delete/:id', (req, res) => {
  const index = res.locals.posts.findIndex(p => p.id === req.params.id);
  if (index === -1) return res.status(404).send('Postausta ei löytynyt');
  res.locals.posts.splice(index, 1);
  res.render('allPost', { message: 'Blogiteksti poistettu!' , posts: res.locals.posts });
});

export default router;

