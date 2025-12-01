import express from 'express';
import { PORT } from './config/env.js';
const app =express();

app.use (express.json());

let books = [
    { titre: "Harry Potter à l'école des sorciers", auteur: "J. K. Rowling", genre: "enfant", ISBN: "12301" },
    { titre: "Da Vinci Code", auteur: "D. Brown", genre: "policier", ISBN: "11244" },
    { titre: "20 000 lieux sous les mers", auteur: "J. Verne", genre: "aventure", ISBN: "23900" }
];

let collections = {};

app.get('/', (req,res)=>{
    res.send('bibli');
});


app.get('/books', (req, res) => {
    res.json(books);
});


app.get('/books/:isbn', (req, res) => {
    const { isbn } = req.params;
    const book = books.find(b => b.ISBN === isbn);
    if (book) {
        res.json(book);
    } else {
        res.json({titre:"introuvable", auteur: "introuvable", genre : "introuvable", ISBN : "introuvable" });
    }
});

app.get('/books/auteur/:auteur', (req, res) => {
    const {auteur} = req.params;
    const filtre = books.filter(b =>b.auteur.toLowerCase() === decodeURIComponent(auteur).toLowerCase());
    res.json(filtre);
});


app.get('/books/genre/:genre', (req, res) => {
    const { genre } = req.params;
    const filtre = books.filter(b => b.genre.toLowerCase() === decodeURIComponent(genre).toLowerCase());
    res.json(filtre);
});

app.get('/books/titre/:titre', (req, res) => {
    const {titre } = req.params;
    const filtre = books.filter(b=>b.titre.toLowerCase()=== decodeURIComponent(titre).toLowerCase());
    res.json(filtre);
});



app.post('/books', (req, res) => {
    const { titre, auteur, genre, ISBN } = req.body;
    const newBook = { titre, auteur, genre, ISBN };
    books.push(newBook);
    res.status(201).json(newBook);
});

app.delete('/books/:isbn', (req, res) => {
    const { isbn } = req.params;
    const i = books.findIndex(b => b.ISBN === isbn);
    if (i !== -1) {
        const del = books.splice(i, 1)[0];
        res.json({
            message: "livre supprimé",
            supp: del
        });
    }
});




app.post('/collections', (req, res) => {
    const { nom } = req.body;
    if (!nom) {
        return res.status(400).json({ message: "Nom requis." });
    }
    if (collections[nom]) {
        return res.status(409).json({ message: "Collection deja existante." });
    }
    collections[nom] = [];
    res.json(collections);
});

app.get('/collections', (req,res) => {
    const collectionListe = Object.keys(collections).map(nom => ({
        nom: nom,
        livres: Object.values(collections[nom])
    }));
    res.json(collectionListe);

});

app.post('/collections/:nom/books', (req, res) => {
    const { nom } = req.params;
    const { isbn } = req.body;
    collections[nom].push(isbn);
    res.status(200).json({ message: `Book ${isbn} added to collection ${nom}.` });
});



app.delete('/collections/:nom/books/:isbn', (req, res) => {
    const { nom, isbn } = req.params;

    const index = collections[nom].indexOf(isbn);
    if (index === -1) {
        return res.status(404).json({ message: `ISBN ${isbn} not found dans ${nom}.` });
    }
    collections[nom].splice(index, 1);

    res.json({
        message: `ISBN ${isbn} supprimé de ${nom}.`,
        collection: collections[nom]
    });
});



app.listen(PORT, ()=>{
    console.log(`BibRest API : http://localhost:${PORT}`);
});

export default app;
