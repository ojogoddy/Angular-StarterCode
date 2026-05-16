import { Directive, ElementRef, EventEmitter, OnDestroy, OnInit, Output } from '@angular/core';

/**
 * Detects clicks outside the host element.
 *
 * Usage:
 *   <div appClickOutside (clickOutside)="onClose()">
 *     Dropdown content
 *   </div>
 */
@Directive({
  selector: '[appClickOutside]',
  standalone: true,
})
export class ClickOutsideDirective implements OnInit, OnDestroy {
  @Output() clickOutside = new EventEmitter<void>();

  private readonly _handler = (event: MouseEvent) => this._onClick(event);

  constructor(private readonly el: ElementRef<HTMLElement>) {}

  ngOnInit(): void {
    // Use setTimeout to avoid catching the click that opened the element
    setTimeout(() => {
      document.addEventListener('click', this._handler, true);
    });
  }

  ngOnDestroy(): void {
    document.removeEventListener('click', this._handler, true);
  }

  private _onClick(event: MouseEvent): void {
    if (!this.el.nativeElement.contains(event.target as Node)) {
      this.clickOutside.emit();
    }
  }
}
