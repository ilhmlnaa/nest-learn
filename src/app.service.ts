import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello World!';
  }

  createHello(pesan: string): { pesan: string; dataType: string } {
    return {
      pesan: pesan,
      dataType: typeof pesan,
    };
  }
}
