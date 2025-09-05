import { Component, OnInit, ViewChild } from '@angular/core';
import { ItemsStore } from './items.store';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { takeUntil } from 'rxjs/operators';
import { Subject } from 'rxjs';
@Component({
  selector: 'app-items-list',
  templateUrl: './items-list.component.html',
  standalone: false,
  providers: [ItemsStore]
})
export class ItemsListComponent implements OnInit {
  displayedColumns: string[] = ['id', 'name', 'description'];
  dataSource = new MatTableDataSource<any>();
  private destroy$ = new Subject<void>();

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  readonly loading$ = this.store.loading$;
  readonly error$ = this.store.error$;

  constructor(private store: ItemsStore) {}

  ngOnInit(): void {
    this.store.loadItems();
    this.store.items$.pipe(takeUntil(this.destroy$)).subscribe(items => {
      this.dataSource.data = items;
      
    });
  }

  applyFilter(event: Event) {
    const value = (event.target as HTMLInputElement).value;
    this.dataSource.filter = value.trim().toLowerCase();
   
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}


