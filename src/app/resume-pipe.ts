import { Pipe, PipeTransform } from '@angular/core';
@Pipe({
  name: 'resume'
})
export class ResumePipe implements PipeTransform {
  transform(value: string, limit: number = 10): string {
    return value.length > limit ? value.substring(0, limit) + '...' :
      value;
  }



}
