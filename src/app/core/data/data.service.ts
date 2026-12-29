import { Injectable, signal } from '@angular/core';
import { PROJECTS } from './projects';
import { SKILLS, getSkillsByCategory } from './skills';
import { EXPERIENCES, EDUCATIONS } from './resume';
import type { Project } from './projects';
import type { Skill } from './skills';
import type { Experience } from './resume';
import type { Education } from './resume';

export type { Project };

@Injectable({ providedIn: 'root' })
export class DataService {
  private readonly projects = signal<Project[]>(PROJECTS);
  private readonly skills = signal<Skill[]>(SKILLS);
  private readonly experiences = signal<Experience[]>(EXPERIENCES);
  private readonly educations = signal<Education[]>(EDUCATIONS);

  getProjects() {
    return this.projects();
  }

  getProjectById(id: string) {
    return this.projects().find((p) => p.id === id);
  }

  getSkills() {
    return this.skills();
  }

  getSkillsByCategory(category: Skill['category']) {
    return getSkillsByCategory(category);
  }

  getExperiences() {
    return this.experiences();
  }

  getEducations() {
    return this.educations();
  }
}
