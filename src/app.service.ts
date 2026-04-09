import { Injectable } from '@nestjs/common';
console.log(process.env.APP_NAME);

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello World!';
  }
}
