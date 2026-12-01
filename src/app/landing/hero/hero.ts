import { ChangeDetectionStrategy, Component, DOCUMENT, inject } from '@angular/core';
import { CONTENT } from '../../content/content';
import { Metrics } from '../../shared/metrics';

@Component({
  selector: 'lm-hero', standalone: true, imports: [Metrics],
  templateUrl: './hero.html', styleUrl: './hero.scss', changeDetection: ChangeDetectionStrategy.OnPush
})
export class HeroSection {
  readonly content = CONTENT.hero;
  private readonly document = inject(DOCUMENT);

  scrollTo(targetId: 'service' | 'formulario'): void {
    const target = this.document.getElementById(targetId);
    if (!target) return;

    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    this.document.defaultView?.history.replaceState(null, '', `#${targetId}`);
  }
}
