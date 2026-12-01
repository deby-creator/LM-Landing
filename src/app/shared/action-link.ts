import { ChangeDetectionStrategy, Component, DOCUMENT, inject, input } from '@angular/core';
import { Action } from '../content/content';

@Component({
  selector: 'lm-action', standalone: true,
  template: '<button type="button" class="action" [class.action--outline]="variant() === \'outline\'" (click)="goToTarget()">{{ action().label }}</button>',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ActionLink {
  readonly action = input.required<Action>();
  readonly variant = input<'solid' | 'outline'>('solid');
  private readonly document = inject(DOCUMENT);

  goToTarget(): void {
    const target = this.document.getElementById(this.action().target);
    if (!target) return;
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.history.replaceState(null, '', `#${this.action().target}`);
  }
}
