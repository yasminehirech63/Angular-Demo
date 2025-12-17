import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ProductsService {

  // Données du service
  private products = [
    { id: 1, name: "Computer", price: 12000 },
    { id: 2, name: "Phone", price: 8000 },
    { id: 3, name: "Tablet", price: 6000 }
  ];

  // Récupérer tous les produits
  getProducts() {
    return this.products;
  }

  // Ajouter un produit
  addProduct(p: any) {
    this.products.push(p);
  }

  // Mettre à jour un produit
  updateProduct(p: any) {
    const index = this.products.findIndex(prod => prod.id === p.id);
    if (index !== -1) {
      this.products[index] = p;
    }
  }

  // Supprimer un produit
  deleteProduct(p: any) {
    this.products = this.products.filter(prod => prod.id !== p.id);
  }
}
