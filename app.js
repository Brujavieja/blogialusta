import express from "express"; 
import bodyParser from "body-parser";
import path from 'path';
import { fileURLToPath } from 'url';
import blogRoutes from './routes/blog.routes.js';

// Sovellus
const app = express(); 
const port = 3000; 

// Polut
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Middleware eli väliohjelmistot
import { postsLocalsMiddleware } from './middleware/postsLocals.js'; // Hakee keskitetystä posts-taulukosta tiedot 
app.use(postsLocalsMiddleware); // Käyttää posts-taulukon tietoja 
app.use(express.static(path.join(__dirname, 'public'))); // Lukee staattiset tiedostot (kuvat, css)
app.use(express.urlencoded({ extended: true })); // Käsittelee lomaketiedot luettavaan muotoon

// View engine eli näkymämoottori (EJS)
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Reitit blogipostauksille
app.use('/', blogRoutes);

// Serverin käynnistys
app.listen(port, () => { 
  console.log(`Server running on port ${port}.`); 
}); 