import { Controller, Get, Post, Body } from '@nestjs/common';
import { AppService } from './app.service';
import { CreateHelloDto } from './dto/create-hello.dto';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Post()
  createHello(@Body() createHelloDto: CreateHelloDto): {
    pesan: string;
    dataType: string;
  } {
    return this.appService.createHello(createHelloDto.pesan);
  }
}
