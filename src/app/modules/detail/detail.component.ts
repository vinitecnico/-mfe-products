import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-detail',
  standalone: false,
  templateUrl: './detail.component.html',
  styleUrl: './detail.component.scss',
})
export class DetailComponent implements OnInit {
  productId: string | null = null;

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    // Opção A: Snapshot (se você sabe que o usuário não vai mudar de um detalhe para outro diretamente)
    this.productId = this.route.snapshot.paramMap.get('id');

    // Opção B: Observable (Recomendado - reage se o ID mudar enquanto o componente está aberto)
    this.route.paramMap.subscribe((params) => {
      this.productId = params.get('id');
      console.log('ID atualizado:', this.productId);
      // Aqui você chamaria seu serviço para buscar os dados do produto:
      // this.productService.getById(this.productId).subscribe(...)
    });
  }
}
