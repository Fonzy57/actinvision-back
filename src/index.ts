// EXPRESS
import express, { Request, Response } from 'express';

// CORS
import cors from "cors";

// TYPES
import { SurveyResponse } from "./types";

const app = express();
const port = 5000;

app.use(express.json());

app.use(cors());

// Fake data
const responses: SurveyResponse[] = [
  { id: 1, date: '2026-01-12', client_name: 'Arthur Pendragon',   rating: 5, comment: 'Service impeccable, très réactif.' },
  { id: 2, date: '2026-01-15', client_name: 'Guenièvre',  rating: 3, comment: 'Correct, mais délais un peu longs.' },
  { id: 3, date: '2026-02-03', client_name: 'Léodagan',   rating: 4, comment: 'Bonne prestation dans l’ensemble.' },
  { id: 4, date: '2026-02-10', client_name: 'Karadoc',   rating: 2, comment: 'Plusieurs points à améliorer.' },
  { id: 5, date: '2026-02-21', client_name: 'Séli',     rating: 5, comment: 'Parfait, je recommande.' },
  { id: 6, date: '2026-03-05', client_name: 'Perceval',   rating: 1, comment: 'Très déçu du suivi.' },
  { id: 7, date: '2026-03-18', client_name: 'Bohort',  rating: 4, comment: 'Équipe à l’écoute et professionnelle.' },
];

app.get("/", (req: Request, res: Response) => {
  res.send('Bienvenu sur mon API !');
})

app.get('/responses', (req: Request, res: Response) => {
  const ratingMinParameter  = req.query.rating_min;

  // if no 'rating_min' parameter in query, return all the data
  if (ratingMinParameter === undefined) {
    return res.json(responses);
  }

  // if there is a limit parameter, we filter the data and return it
  // query parameter are strings so we cast the value as number
  const ratingMin = Number(ratingMinParameter);

  // first check : query parameter 'rating_min' is a number
  if (isNaN(ratingMin)) {
    return res.status(400).json({
      error : "Le paramètre 'rating_min' doit être un nombre"
    })
  } 
  
  // second check : query parameter 'rating_min' is a number between 1 and 5
  if (ratingMin < 1 || ratingMin > 5) {
    return res.status(400).json({
      error : "Le paramètre 'rating_min' doit être un nombre compris entre 1 et 5"
    })
  } 
  
  // if everything is okay we filter the data and return it
  const dataFiltered = responses.filter(response => response.rating >= ratingMin)

  return res.json(dataFiltered);
});


app.listen(port, () => {
  console.log(`API tourne sur http://localhost:${port}`);
});