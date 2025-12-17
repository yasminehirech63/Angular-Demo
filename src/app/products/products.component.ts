import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ProductsService } from '../products.service';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css']
})
export class ProductsComponent implements OnInit {

  // Liste des produits
  products: any[] = [];

  // Produit sélectionné
  selectedProduct: any = null;

  // Formulaire (utilisé pour Add + Edit)
  newProduct = {
    id: 0,
    name: '',
    price: 0
  };

  // Mode édition
  editMode = false;

  // Injection du service
  constructor(private productService: ProductsService) {}

  // Initialisation des données (évite l'erreur "used before initialization")
  ngOnInit() {
    this.products = this.productService.getProducts();
  }

  selectProduct(p: any) {
    this.selectedProduct = p;
  }

  deleteProduct(p: any) {
    this.productService.deleteProduct(p);
  }

  startEdit(p: any) {
    this.newProduct = { ...p }; // copie du produit dans le formulaire
    this.editMode = true;
  }

  addProduct() {
    if (this.editMode) {
      // Mise à jour
      this.productService.updateProduct({ ...this.newProduct });
      this.editMode = false;
    } else {
      // Ajout
      this.productService.addProduct({ ...this.newProduct });
    }

    // Reset du formulaire
    this.newProduct = { id: 0, name: '', price: 0 };
  }
}
