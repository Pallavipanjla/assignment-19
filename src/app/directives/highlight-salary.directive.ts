import { Directive, ElementRef, Input, OnInit } from '@angular/core';

@Directive({
  selector: '[appHighlightSalary]',
  standalone: false
})
export class HighlightSalaryDirective implements OnInit {

  @Input() appHighlightSalary!: number;

  constructor(private el: ElementRef) {}

  ngOnInit() {
    if (this.appHighlightSalary >= 800000) {
      this.el.nativeElement.style.color = '#0d6efd';
      this.el.nativeElement.style.fontWeight = '600';
    } else if (this.appHighlightSalary >= 600000) {
      this.el.nativeElement.style.color = '#0d6efd';
      this.el.nativeElement.style.fontWeight = '600';
    } else {
      this.el.nativeElement.style.color = '#6c757d';
    }
  }
}
