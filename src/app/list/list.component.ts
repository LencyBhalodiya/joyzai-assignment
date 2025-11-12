import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

interface TreeNode {
  key: string;
  children: TreeNode[];
}

@Component({
  selector: 'app-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './list.component.html',
  styleUrl: './list.component.scss'
})
export class ListComponent {

  @Input() items: any = {};

  treeData: TreeNode[] = [];

  ngOnInit(): void {
    this.treeData = this.buildTree();
  }
  buildTree(): TreeNode[] {

    const allValues = new Set<string>();

    for (const key in this.items) {
      this.items[key].forEach((value: string) => allValues.add(value));
    }
    const rootKeys = Object.keys(this.items).filter(key => !allValues.has(key));
    return rootKeys.map(rootKey => this.buildNode(rootKey));
  }

  buildNode(key: string): TreeNode {
    const children = this.items[key] || [];
    return { key, children: children.map((child: string) => this.buildNode(child)) };
  }
}
