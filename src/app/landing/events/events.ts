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
    { src: 'assets/events/GAS_STATION_1.png', alt: 'Activación LIQUI MOLY Service Station con auto de competencia' },
    { src: 'assets/events/image00020.png', alt: 'Promotora LIQUI MOLY entregando premios a clientes' },
    { src: 'assets/events/image00024.png', alt: 'Exhibición de productos y ruleta LIQUI MOLY' },
    { src: 'assets/events/image00037.png', alt: 'Equipo de activación LIQUI MOLY bajo carpa' },
    { src: 'assets/events/IMG_6406.png', alt: 'Auto de competencia junto a exhibidor LIQUI MOLY' },
    { src: 'assets/events/IMG_6407.png', alt: 'Productos promocionales en módulo LIQUI MOLY' },
    { src: 'assets/events/IMG_6418.png', alt: 'Activación comercial en LIQUI MOLY Service Station' },
    { src: 'assets/events/IMG_6529.png', alt: 'Clientes recibiendo servicio en estación LIQUI MOLY' },
    { src: 'assets/events/IMG_6533.png', alt: 'Entrega de premios a cliente motociclista' },
    { src: 'assets/events/IMG_6543.png', alt: 'Vista exterior de LIQUI MOLY Service Station' },
    { src: 'assets/events/IMG_8326.png', alt: 'Promotoras en módulo de productos LIQUI MOLY' },
    { src: 'assets/events/IMG_8348.png', alt: 'Servicio automotor durante activación LIQUI MOLY' },
    { src: 'assets/events/IMG_8358.png', alt: 'Equipo LIQUI MOLY en evento de estación' },
    { src: 'assets/events/IMG_8743.png', alt: 'Exhibición de productos LIQUI MOLY en evento' },
    { src: 'assets/events/IMG_8761.png', alt: 'Promotoras presentando productos LIQUI MOLY' },
    { src: 'assets/events/IMG_8766.png', alt: 'Cliente premiada en activación LIQUI MOLY' },
    { src: 'assets/events/IMG_8781.png', alt: 'Ruleta y productos promocionales LIQUI MOLY' },
    { src: 'assets/events/IMG_8784.png', alt: 'Elemento promocional I Love LIQUI MOLY' },
    { src: 'assets/events/38f1cef1-f5ee-4c18-8d23-3a8dd34436cb.png', alt: 'Aplicación de aditivo LIQUI MOLY en automóvil' }
  ];
}
