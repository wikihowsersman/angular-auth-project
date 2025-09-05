
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ItemsRoutingModule } from './items-routing.module';
import { ItemsListComponent } from './items-list.component';
import { MaterialModule } from '../../material.module';

@NgModule({
  declarations: [ItemsListComponent],
  imports: [CommonModule, ItemsRoutingModule, MaterialModule]
})
export class ItemsModule {}
