import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CONTENT } from '../../content/content';
import { SectionBar } from '../../shared/section-bar';

@Component({ selector: 'lm-model', standalone: true, imports: [SectionBar], templateUrl: './model.html', styleUrl: './model.scss', changeDetection: ChangeDetectionStrategy.OnPush })
export class ModelSection { readonly content = CONTENT.sections.service; }
