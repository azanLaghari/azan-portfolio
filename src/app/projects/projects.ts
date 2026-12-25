import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Project {
  title: string;
  description: string;
  tools: string;
  role: string;
  category: 'All';
}

interface Social {
  name: string;
  url: string;
}

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class Projects {
  activeFilter: 'All' = 'All';
  filters = ['All'];

  socials: Social[] = [
    { name: 'GitHub', url: 'https://github.com/azanLaghari' },
    { name: 'LinkedIn', url: 'https://linkedin.com/in/azan-laghari-674986404' },
    { name: 'Indeed', url: 'https://profile.indeed.com' },
  ];

  projects: Project[] = [
    {
      title: 'Multimodal Content Misinformation Detection System',
      role :'Role: Full-Stack Developer',
      tools:
        'Tools & Technologies: Java, Spring Boot, Angular, Gemini 1.5 API, Google Fact Check API',
      description:
        'Developed a full-stack web application that detects misinformation in multimodal content, including text, images, and short video. Built the backend using Spring Boot to develop RESTful APIs and the frontend using Angular for a responsive user interface. Integrated the Gemini 1.5 API for AI-based content analysis and the Google Fact Check API to verify claims against trusted fact-checking sources. The system provides users with AI-generated analysis and fact-check results to help identify potentially misleading content.',
      category: 'All',
    },
    {
      title: 'Fees Management System',
      role :'Role: Full-Stack Developer',
      tools:
        'Tools & Technologies: Java, Spring Boot, Angular, Spring Data JPA, Spring Security, MySQL',
      description:
        'Developed a full-stack web application to manage student fee records efficiently. Built RESTful APIs using Spring Boot, implemented secure user authentication and authorization with Spring Security, and managed database operations using Spring Data JPA and MySQL. Developed a responsive frontend with Angular for managing students, fee payments, and reports. Applied a layered architecture to create a secure, scalable, and maintainable application.',
      category: 'All',
    },
    {
      title: 'Online Complaint Management System',
      role :'Role: Full-Stack Developer',
      tools:
        'Tools & Technologies: Java, Spring MVC, JSP, Spring Data JPA, MySQL',
      description:
        'Developed a web-based Online Complaint Management System to streamline the process of submitting, tracking, and resolving complaints. Built the application using Spring MVC and JSP, implemented database operations with Spring Data JPA and MySQL, and followed the MVC architecture to ensure a clean and maintainable codebase. Developed features including user registration, complaint submission, complaint status tracking, complaint management, and administrative handling to improve communication and resolution efficiency.',
      category: 'All',
    },
    {
      title: 'Library Management System',
      role :'Role: Full-Stack Developer',
      tools: 'Tools & Technologies: Java, Servlet, JSP, JDBC, MySQL',
      description:
        'Developed a web-based Library Management System to efficiently manage library operations. Built the application using Java Servlets and JSP for the frontend and backend, implemented database connectivity with JDBC and MySQL, and followed the MVC architecture for a structured and maintainable application. Developed features including book management, member registration, book issuing and returning, search functionality, due date tracking, and record management to improve the efficiency of library administration.',
      category: 'All',
    },
  ];

  get filteredProjects(): Project[] {
    if (this.activeFilter === 'All') return this.projects;
    return this.projects.filter((p) => p.category === this.activeFilter);
  }

  setFilter(filter: string) {
    this.activeFilter = filter as 'All';
  }
}
