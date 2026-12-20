import { Produit } from '../models/produit';

export const CATALOGUE: Produit[] = [
  new Produit({
    id: 'p1',
    nom: 'Prod1',
    prix: 60,
    image: 'images/prod1.jpg',
    image2: 'images/prod1_b.jpg',
    stock: 10,
    solde: 0,
    description: 'boring hidden'
  }),
  new Produit({
    id: 'p2',
    nom: 'Prod2',
    prix: 40,
    image: 'images/prod2.jpg',
    image2: 'images/prod2_b.jpg',
    stock: 5,
    solde: 50
  }),
  new Produit({
    id: 'p3',
    nom: 'Prod3',
    prix: 54,
    image: 'images/prod3.jpg',
    image2: 'images/prod3_b.jpg',
    stock: 0,
    solde: 0,
    description: 'Ac black flag'
  }),
  new Produit({
    id: 'p4',
    nom: 'Prod4',
    prix: 50.5,
    image: 'images/prod4.jpg',
    image2: 'images/prod4_b.jpg',
    stock: 2,
    solde: 30
  })
];
