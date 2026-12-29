import { AsyncPipe } from '@angular/common';
import {
  Component,
  inject,
  output,
  ChangeDetectionStrategy,
} from '@angular/core';
import { MatGridList, MatGridTile } from '@angular/material/grid-list';
import { MatIcon } from '@angular/material/icon';
import { Observable } from 'rxjs';
import { ItemService } from 'src/app/services/item.service';
import { Item } from 'src/models/item.model';

@Component({
  selector: 'app-item-selector',
  templateUrl: './item-selector.component.html',
  styleUrls: ['./item-selector.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [MatGridList, MatGridTile, MatIcon, AsyncPipe],
})
export class ItemSelectorComponent {
  private readonly is = inject(ItemService);

  columns = Math.floor(window.innerWidth / 170).toString();
  items: Observable<Item[]>;

  readonly choose = output<Item>();

  constructor() {
    this.items = this.is.list();
  }

  selectItem(item: Item) {
    this.choose.emit(item);
  }
}
