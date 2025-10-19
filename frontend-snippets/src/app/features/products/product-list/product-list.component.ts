import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatTableDataSource } from '@angular/material/table';
import { Product } from '../../../core/models/product';
import { ProductService } from '../../../core/services/product.service';
import { ProductFormDialogComponent } from '../product-form-dialog/product-form-dialog.component';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html'
})
export class ProductListComponent implements OnInit {
  displayedColumns = ['name', 'price', 'stock', 'actions'];
  dataSource = new MatTableDataSource<Product>([]);

  constructor(private api: ProductService, private dialog: MatDialog) {}
  ngOnInit(): void { this.load(); }
  load() { this.api.list().subscribe(data => this.dataSource.data = data); }
  openCreate() {
    const ref = this.dialog.open(ProductFormDialogComponent, { data: null });
    ref.afterClosed().subscribe(ok => ok && this.load());
  }
  openEdit(row: Product) {
    const ref = this.dialog.open(ProductFormDialogComponent, { data: row });
    ref.afterClosed().subscribe(ok => ok && this.load());
  }
  delete(row: Product) {
    if (!row.id) return;
    if (confirm(`Excluir "${row.name}"?`)) {
      this.api.remove(row.id).subscribe(() => this.load());
    }
  }
}
