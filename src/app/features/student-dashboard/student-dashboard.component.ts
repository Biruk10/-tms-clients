import { Component, signal, computed, inject } from "@angular/core";
import { CourseCardComponent } from "../../ui/course-card/course-card.component";
import { Course } from "../../Models/course.model";
import { rxResource } from "@angular/core/rxjs-interop";
import { CourseService } from "../../services/course";


@Component({
  selector: "app-student-dashboard",
  standalone: true,
  imports: [CourseCardComponent],
  templateUrl: "./student-dashboard.component.html",
  styleUrl: "./student-dashboard.component.scss",
  
})
export class StudentDashboardComponent {
  studentName = signal("Liya Kebede");
  earnedCredits = signal(45);

  graduationStatus = computed(() =>
    this.earnedCredits() >= 120 ? "Eligible for Graduation" : "In Progress"
  );

  registerForClass() {
    this.earnedCredits.update((c) => c + 3);
  }
  selectedCourse = signal<Course | null>(null);
  private api = inject(CourseService);

  coursesResource = rxResource({
    stream: () => this.api.getAll(),
  });
handleEnroll(course: Course) {
this.selectedCourse.set(course);
console.log('Enrollment requested for:', course.title);
}

}