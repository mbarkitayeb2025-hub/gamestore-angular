import { Component, Input, Output, EventEmitter, HostListener } from '@angular/core';
import { Produit } from '../../shared/models/produit';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-detail.html',
  styleUrls: ['./product-detail.css']
})
export class ProductDetailComponent {
  @Input() message: string = '';
  @Input() produit!: Produit;

  @Output() close = new EventEmitter<void>();

  @HostListener('document:keydown.escape')
  onEscape() {
    this.close.emit();
  }
}
