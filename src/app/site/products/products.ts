import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Produit } from '../../shared/models/produit';
import { ProductDetailComponent } from '../product-detail/product-detail';
import { ProductService } from '../../services/product-service';
import { CATEGORIES } from '../../shared/mock-data/categories';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, ProductDetailComponent, RouterLink],
  templateUrl: './products.html',
  styleUrls: ['./products.css']
})
export class ProductsComponent implements OnInit {
  private productService = inject(ProductService);
  private route = inject(ActivatedRoute);

  produits = signal<Produit[]>([]);
  erreur = signal<string | null>(null);
  categorieId = signal<string | null>(null);

  categorie = computed(() => CATEGORIES.find(c => c.id === this.categorieId()) ?? null);

  visibles = computed(() => {
    const id = this.categorieId();
    return id ? this.produits().filter(p => p.categId === id) : this.produits();
  });
  hoveredProductId: string | null = null;
  selectedProduct: Produit | null = null;

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => this.categorieId.set(params.get('id')));

    this.productService.getProducts().subscribe({
      next: (data) => {
        this.produits.set(data);
        this.erreur.set(null);
      },
      error: (err) => {
        console.error('Error fetching products', err);
        this.erreur.set(err?.message ?? 'Erreur inconnue');
      }
    });
  }

  onHover(id: string) { this.hoveredProductId = id; }
  onLeave() { this.hoveredProductId = null; }
  afficherDetails(prod: Produit) { this.selectedProduct = prod; }
}
