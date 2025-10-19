import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { FormBuilder, Validators } from '@angular/forms';
import { Product } from '../../../core/models/product';
import { ProductService } from '../../../core/services/product.service';

@Component({
  selector: 'app-product-form-dialog',
  templateUrl: './product-form-dialog.component.html'
})
export class ProductFormDialogComponent {
  form = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    price: [0, [Validators.required, Validators.min(0)]],
    stock: [0, [Validators.required, Validators.min(0)]],
  });

  constructor(
    private fb: FormBuilder,
    private api: ProductService,
    private ref: MatDialogRef<ProductFormDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: Product | null
  ) { if (data) this.form.patchValue(data); }

  save() {
    if (this.form.invalid) return;
    const value = this.form.value as Product;
    const req = this.data?.id ? this.api.update(this.data.id!, value) : this.api.create(value);
    req.subscribe(() => this.ref.close(true));
  }
}
