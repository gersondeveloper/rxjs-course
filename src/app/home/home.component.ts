import {Component, inject, OnInit} from '@angular/core';
import {Course} from "../model/course";
import { Observable, map, shareReplay } from 'rxjs';
import {CoursesService} from "../services/courses.service";


@Component({
    selector: 'home',
    templateUrl: './home.component.html',
    styleUrls: ['./home.component.css'],
    standalone: false
})
export class HomeComponent implements OnInit {

  coursesService = inject(CoursesService);
  beginnerCourses$: Observable<Course[]>;
  advancedCourses$: Observable<Course[]>;

  constructor() { }

  ngOnInit() {

    const sharedCourses$ = this.coursesService.courses$.pipe(shareReplay(1));

    this.beginnerCourses$ = sharedCourses$.pipe(
      map(courses => courses.filter(course => course.category === 'BEGINNER'))
    );

    this.advancedCourses$ = sharedCourses$.pipe(
      map(courses => courses.filter(course => course.category === 'ADVANCED'))
    );
  }
}
