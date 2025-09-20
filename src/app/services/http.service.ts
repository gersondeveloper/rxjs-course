import { Injectable } from '@angular/core';
import {Observable} from "rxjs";

@Injectable({
  providedIn: 'root'
})
export class HttpService {

  constructor() { }

  createHttpObservable(url: string) {
    return new Observable(observer => {
      const controller = new AbortController();
      const signal = controller.signal;

      fetch(url, { signal })
        .then(response => {
          if (!response.ok) {
            throw new Error(`HTTP ${response.status} ${response.statusText}`);
          }
          return response.json();
        })
        .then(body => {
          observer.next(body);
          observer.complete();
        })
        .catch(error => {
          if (error && error.name === 'AbortError') {
            return;
          }
          observer.error(error);
        });

      return () => controller.abort();
    });
  }
}
