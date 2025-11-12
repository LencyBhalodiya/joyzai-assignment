import { Component, signal, WritableSignal } from '@angular/core';
import { ListComponent } from './list/list.component';

interface Obj {
  [key: string]: string[];
}
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ListComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  listData: WritableSignal<Obj> = signal({
    "a": ["b", "c"],
    "b": ["d", "e"],
    "c": ["f", "g"],
    "e": ["h", "i"],
    "f": ["j", "k"]
  })
}
