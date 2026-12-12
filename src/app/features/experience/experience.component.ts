import { Component, signal, ChangeDetectionStrategy } from '@angular/core';

import { EXPERIENCES, EDUCATION_LIST } from '../../core/data/portfolio-data';
import { Experience } from '../../core/models/portfolio.models';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [],
  templateUrl: './experience.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './experience.component.scss'
})
export class ExperienceComponent {
  experiences = EXPERIENCES;
  educationList = EDUCATION_LIST;
  showAll = signal(false);
  selectedTab = signal<string>('accolite');

  currentExp(): Experience | undefined {
    return this.experiences.find(e => e.id === this.selectedTab());
  }
}
