import { Categorie } from '../models/categorie';

export const CATEGORIES: Categorie[] = [
  new Categorie({ id: 'action', nom: 'Action Games', icon: '💥' }),
  new Categorie({ id: 'horror', nom: 'Horror Games', icon: '👻' }),
  new Categorie({ id: 'rpg', nom: 'RPGs', icon: '🧙' }),
  new Categorie({ id: 'consoles', nom: 'Consoles', icon: '🎮' }),
  new Categorie({ id: 'accessories', nom: 'Accessories', icon: '🎧' })
];
