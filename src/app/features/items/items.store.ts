
import { Injectable } from '@angular/core';
import { ComponentStore } from '@ngrx/component-store';
import { HttpClient } from '@angular/common/http';
import { tap, switchMap, catchError, of } from 'rxjs';

export interface Item { id: number; name: string; description: string; }

interface ItemsState {
  items: Item[];
  loading: boolean;
  error: string | null;
}

@Injectable()
export class ItemsStore extends ComponentStore<ItemsState> {
  readonly items$ = this.select(s => s.items);
  readonly loading$ = this.select(s => s.loading);
  readonly error$ = this.select(s => s.error);

  constructor(private http: HttpClient) {
    super({ items: [], loading: false, error: null });
  }

  readonly loadItems = this.effect((trigger$) =>
    trigger$.pipe(
      tap(() => this.patchState({ loading: true, error: null })),
      switchMap(() =>
        this.http.get<Item[]>('/api/items').pipe(
          tap({
            next: (items) => this.patchState({ items, loading: false }),
            error: (err) => this.patchState({ error: err?.message || 'Error', loading: false }),
          }),
          catchError((err) => {
            this.patchState({ error: err?.message || 'Error', loading: false });
            return of([]);
          })
        )
      )
    )
  );
}
