import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-timetable-cell',
  templateUrl: './timetable-cell.component.html',
  styleUrls: ['./timetable-cell.component.css']
})
export class TimetableCellComponent {
  @Input() schedule: any = null;
  @Input() isToday: boolean = false;
  @Output() cellClick = new EventEmitter<void>();
  @Output() editClick = new EventEmitter<void>();
  @Output() deleteClick = new EventEmitter<void>();

  onCellClick() {
    this.cellClick.emit();
  }

  onEditClick(event: Event) {
    event.stopPropagation();
    this.editClick.emit();
  }

  onDeleteClick(event: Event) {
    event.stopPropagation();
    this.deleteClick.emit();
  }
}

