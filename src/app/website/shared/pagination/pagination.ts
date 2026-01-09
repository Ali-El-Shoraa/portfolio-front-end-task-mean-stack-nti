import { Component, computed, EventEmitter, Input, Output, numberAttribute } from '@angular/core';
import { CommonModule } from '@angular/common'; // ✅ أضف CommonModule

@Component({
  selector: 'app-pagination',
  standalone: true, // ✅ Standalone
  imports: [CommonModule], // ✅ أضف هذا
  templateUrl: './pagination.html',
  styleUrl: './pagination.css',
})
export class Pagination {
  @Input() pagination: any = null;
  @Output() pageChange = new EventEmitter<number>();

  // ✅ Method لحساب العناصر المعروضة
  getDisplayedRange(): { start: number; end: number } {
    if (!this.pagination) return { start: 0, end: 0 };

    const start = (this.pagination.page - 1) * this.pagination.limit + 1;
    const end = Math.min(this.pagination.page * this.pagination.limit, this.pagination.total);

    return { start, end };
  }

  visiblePages = computed(() => {
    const pages = this.pagination?.pages || 0;
    const current = this.pagination?.page || 1;

    if (pages <= 5) {
      return Array.from({ length: pages }, (_, i) => i + 1);
    }

    const start = Math.max(1, current - 2);
    const end = Math.min(pages, current + 2);
    return Array.from({ length: end - start + 1 }, (_, i) => start + i);
  });

  previous() {
    if (this.pagination?.page > 1) {
      this.pageChange.emit(this.pagination.page - 1);
    }
  }

  next() {
    if (this.pagination?.hasNext) {
      this.pageChange.emit(this.pagination.page + 1);
    }
  }

  goTo(page: number) {
    this.pageChange.emit(page);
  }
}
