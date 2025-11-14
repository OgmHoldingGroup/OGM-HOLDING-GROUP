import { Component, OnInit, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Service {
  icon: string;
  title: string;
  description: string;
}

interface Stat {
  number: string;
  label: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './landing-page.component.html',
  styleUrl: './landing-page.component.scss',
})
export class LandingPageComponent {
  isMenuOpen = false;
  scrolled = false;

  services: Service[] = [
    {
      icon: '🌍',
      title: 'الحلول العالمية',
      description: 'نقدم حلول أعمال متكاملة تواكب المعايير العالمية',
    },
    {
      icon: '👥',
      title: 'فريق محترف',
      description: 'فريق من الخبراء المتخصصين في مختلف المجالات',
    },
    {
      icon: '📈',
      title: 'نمو مستدام',
      description: 'استراتيجيات نمو مبتكرة لتحقيق أهداف شركائنا',
    },
    {
      icon: '🏆',
      title: 'التميز والجودة',
      description: 'التزام تام بأعلى معايير الجودة والتميز',
    },
  ];

  stats: Stat[] = [
    { number: '500+', label: 'مشروع ناجح' },
    { number: '200+', label: 'عميل راضي' },
    { number: '15+', label: 'سنة خبرة' },
    { number: '50+', label: 'فريق عمل' },
  ];

  ngOnInit() {}

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.scrolled = window.scrollY > 50;
  }

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }

  scrollToSection(sectionId: string) {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      this.isMenuOpen = false;
    }
  }
}
