import {Injectable, inject} from '@angular/core';
import {map} from "rxjs";
import {Course} from "../model/course";
import {environment} from '../../environments/environment';
import {HttpService} from "./http.service";

@Injectable({
  providedIn: 'root'
})
export class CoursesService {

  private http = inject(HttpService);

  courses$ = this.http.createHttpObservable(`${environment.baseApiUrl}/api/courses`)
    .pipe(map(response => Object.values(response["payload"]) as Course[]));
}
