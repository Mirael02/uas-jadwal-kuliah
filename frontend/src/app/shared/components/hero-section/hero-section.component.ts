
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-hero-section',
  standalone: true,
  templateUrl: './hero-section.component.html'
})
export class HeroSectionComponent {
  @Input() bgText: string = '';
}
