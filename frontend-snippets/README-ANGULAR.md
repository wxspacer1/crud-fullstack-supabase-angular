# Frontend (Angular + Angular Material) – Instruções

## 1) Criar projeto
```bash
npm i -g @angular/cli
ng new frontend --routing --style=scss
cd frontend
ng add @angular/material
```

## 2) Criar módulos/componentes
```bash
ng g c features/products/product-list
ng g c features/products/product-form-dialog
mkdir -p src/app/core/models src/app/core/services
```

## 3) Copiar os arquivos deste diretório para o projeto Angular:
- `src/app/core/models/product.ts`
- `src/app/core/services/product.service.ts`
- `src/app/features/products/product-list/product-list.component.ts`
- `src/app/features/products/product-list/product-list.component.html`
- `src/app/features/products/product-form-dialog/product-form-dialog.component.ts`
- `src/app/features/products/product-form-dialog/product-form-dialog.component.html`

## 4) Importar módulos do Material no `app.module.ts`
HttpClientModule, ReactiveFormsModule, MatTableModule, MatButtonModule, MatDialogModule, MatFormFieldModule, MatInputModule.

## 5) Executar
```bash
ng serve -o
```
Edite a URL da API no `product.service.ts` se necessário.
