import { Component, ElementRef, EventEmitter, Output, inject, signal, viewChild } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ProductService } from '../../services/product-service';
import { CATEGORIES } from '../../shared/mock-data/categories';

type ImageField = 'image' | 'image2';

@Component({
  selector: 'app-product-add',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './product-add.html',
  styleUrls: ['./product-add.css']
})
export class ProductAdd {
  private fb = inject(FormBuilder);
  private productService = inject(ProductService);

  @Output() added = new EventEmitter<void>();

  private readonly defaults = {
    nom: '',
    prix: 0,
    stock: 0,
    description: '',
    categId: '',
    image: 'images/default2.png',
    image2: 'images/default2.png',
    solde: 0
  };

  productForm = this.fb.group({
    nom: [this.defaults.nom, Validators.required],
    prix: [this.defaults.prix, Validators.required],
    stock: [this.defaults.stock],
    description: [this.defaults.description],
    categId: [this.defaults.categId],
    image: [this.defaults.image],
    image2: [this.defaults.image2],
    solde: [this.defaults.solde]
  });

  categories = CATEGORIES;

  preview1 = signal<string | null>(null);
  preview2 = signal<string | null>(null);
  fileError = signal<string | null>(null);

  private mainFile = viewChild<ElementRef<HTMLInputElement>>('mainFile');
  private sideFile = viewChild<ElementRef<HTMLInputElement>>('sideFile');

  async onFileSelected(event: Event, field: ImageField) {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      this.fileError.set('Choisissez un fichier image (JPG, PNG ou WEBP).');
      input.value = '';
      return;
    }

    try {
      const dataUrl = await this.shrinkImage(file);
      this.productForm.controls[field].setValue(dataUrl);
      (field === 'image' ? this.preview1 : this.preview2).set(dataUrl);
      this.fileError.set(null);
    } catch {
      this.fileError.set('Impossible de lire cette image. Essayez un autre fichier.');
      input.value = '';
    }
  }

  removeImage(field: ImageField) {
    this.productForm.controls[field].setValue(this.defaults[field]);
    (field === 'image' ? this.preview1 : this.preview2).set(null);
    const input = (field === 'image' ? this.mainFile() : this.sideFile())?.nativeElement;
    if (input) input.value = '';
  }

  onAddProduct() {
    if (!this.productForm.valid) return;

    const payload = { ...this.productForm.getRawValue() };
    if (payload.image !== this.defaults.image && payload.image2 === this.defaults.image2) {
      payload.image2 = payload.image;
    }

    this.productService.addProduct(payload as any).subscribe({
      next: () => {
        alert('Product Added Successfully!');
        this.productForm.reset(this.defaults);
        this.preview1.set(null);
        this.preview2.set(null);
        const a = this.mainFile()?.nativeElement;
        const b = this.sideFile()?.nativeElement;
        if (a) a.value = '';
        if (b) b.value = '';
        this.added.emit();
      },
      error: () => alert('Error adding product')
    });
  }

  private shrinkImage(file: File, maxSize = 800): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(reader.error);
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error('unreadable image'));
        img.onload = () => {
          const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
          const canvas = document.createElement('canvas');
          canvas.width = Math.round(img.width * scale);
          canvas.height = Math.round(img.height * scale);
          const ctx = canvas.getContext('2d');
          if (!ctx) { reject(new Error('no canvas')); return; }
          ctx.fillStyle = '#fff';
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL('image/jpeg', 0.82));
        };
        img.src = reader.result as string;
      };
      reader.readAsDataURL(file);
    });
  }
}
