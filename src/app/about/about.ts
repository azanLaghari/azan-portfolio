import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {
  skills: string[] = [
    'Java',
    'Core Java',
    'Servlets',
    'JSP',
    'JDBC',
    'Spring Boot',
    'Spring MVC',
    'Spring Data JPA',
    'Hibernate',
    'RESTful APIs',
    'JWT',
    'Spring Security',
    'MySQL',
    'HTML',
    'CSS',
    'Angular',
    'Microservices',
    'GitHub',
    'Maven',
    'Postman',
    'Object-Oriented Programming (OOP)',
  ];
}
