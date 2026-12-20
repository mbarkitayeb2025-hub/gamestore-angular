export class Produit {
  id: string;
  nom: string;
  image: string;
  prix: number;
  description: string;
  categId: string;

  image2: string;
  stock: number;
  solde: number;

  constructor(args: Partial<Produit> = {}) {
    this.id = args.id ?? '';
    this.nom = args.nom ?? 'Produit';
    this.image = args.image ?? 'default.png';
    this.prix = args.prix ?? 0;
    this.description = args.description ?? '';
    this.categId = args.categId ?? '';

    this.image2 = args.image2 ?? 'default2.png';
    this.stock = args.stock ?? 0;
    this.solde = args.solde ?? 0;
  }
}
