import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'lm-events',
  standalone: true,
  templateUrl: './events.html',
  styleUrl: './events.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class EventsSection {
  readonly photos = [
    { src: 'assets/hero-station-1920.jpg', alt: 'Estación LIQUI MOLY al atardecer' },
    { src: 'assets/service-station-sign.jpg', alt: 'Señal de una estación LIQUI MOLY' },
    { src: 'assets/flotillas-palomar-1.png', alt: 'Activación para flotillas en El Palomar' },
    { src: 'assets/flotillas-palomar-2.png', alt: 'Experiencia de clientes en estación' },
    { src: 'assets/benefit-automotive-station.png', alt: 'Operación automotriz en estación' },
    { src: 'assets/benefit-technology-station.png', alt: 'Tecnología aplicada en estación' },
    { src: 'assets/flotillas-santa-lucia-1.png', alt: 'Clientes en Santa Lucía' },
    { src: 'assets/flotillas-santa-lucia-2.png', alt: 'Activación de servicio en Santa Lucía' }
  ];
}
