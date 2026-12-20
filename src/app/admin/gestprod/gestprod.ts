import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../services/product-service';
import { Produit } from '../../shared/models/produit';
import { CATEGORIES } from '../../shared/mock-data/categories';
import { ProductAdd } from '../product-add/product-add';

@Component({
  selector: 'app-gestprod',
  standalone: true,
  imports: [CommonModule, ProductAdd],
  templateUrl: './gestprod.html',
  styleUrls: ['./gestprod.css']
})
export class Gestprod implements OnInit {
  private productService = inject(ProductService);
  produits = signal<Produit[]>([]);
  categories = CATEGORIES;

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts() {
    this.productService.getProducts().subscribe(data => this.produits.set(data));
  }

  onCategoryChange(id: string, categId: string) {
    this.productService.updateProduct(id, { categId }).subscribe(() => this.loadProducts());
  }

  onDelete(id: string) {
    if(confirm('Are you sure you want to delete this product?')) {
      this.productService.deleteProduct(id).subscribe(() => {
        this.loadProducts();
      });
    }
  }
}
