import { Component, OnInit } from '@angular/core';
import { Product } from '../../models/product'; // FIXED: Use relative path
import { AuthService } from '../../services/auth.service'; // FIXED: Use relative path
import { ProductService } from '../../services/product.service'; // FIXED: Use relative path

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css']
})
export class ProductsComponent implements OnInit {
  products: Product[] = [];
  filteredProducts: Product[] = [];
  searchTerm: string = '';
  isLoading: boolean = false;
  categories: string[] = [];
  selectedCategory: string = '';

  constructor(
    private productService: ProductService,
    public authService: AuthService
  ) { }

  ngOnInit(): void {
    this.loadProducts();
    this.loadCategories();
  }

  loadProducts(): void {
    this.isLoading = true;
    this.productService.getProducts().subscribe({
      next: (products: Product[]) => {
        this.products = products;
        this.filteredProducts = products;
        this.isLoading = false;
      },
      error: (error: any) => {
        console.error('Error loading products:', error);
        this.isLoading = false;
      }
    });
  }

  loadCategories(): void {
    this.productService.getCategories().subscribe({
      next: (categories: string[]) => {
        this.categories = categories;
      },
      error: (error: any) => {
        console.error('Error loading categories:', error);
      }
    });
  }

  onSearch(): void {
    if (this.searchTerm) {
      this.filteredProducts = this.products.filter(product =>
        product.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        product.category.toLowerCase().includes(this.searchTerm.toLowerCase())
      );
    } else {
      this.filteredProducts = this.products;
    }
  }

  onCategoryChange(): void {
    if (this.selectedCategory) {
      this.filteredProducts = this.products.filter(product =>
        product.category === this.selectedCategory
      );
    } else {
      this.filteredProducts = this.products;
    }
  }

  logout(): void {
    this.authService.logout();
  } 
}