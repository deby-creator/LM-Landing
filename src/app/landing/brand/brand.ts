import { ChangeDetectionStrategy, Component, HostListener, signal } from '@angular/core';
import { CONTENT } from '../../content/content';
import { SectionBar } from '../../shared/section-bar';

@Component({ selector: 'lm-brand', standalone: true, imports: [SectionBar], templateUrl: './brand.html', styleUrl: './brand.scss', changeDetection: ChangeDetectionStrategy.OnPush })
export class BrandSection {
  readonly content = CONTENT.sections.respaldo;
  readonly icons = ['brand-icon-international.svg', 'brand-icon-trajectory.svg', 'brand-icon-performance.svg'];
  readonly videoOpen = signal(false);

  openVideo(): void { this.videoOpen.set(true); }
  closeVideo(): void { this.videoOpen.set(false); }

  @HostListener('document:keydown.escape')
  closeVideoWithEscape(): void { this.closeVideo(); }
}
