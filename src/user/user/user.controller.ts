import {
  Controller,
  Get,
  Post,
  Req,
  Res,
  Param,
  Query,
  Header,
  HttpCode,
  Redirect,
} from '@nestjs/common';
import type { HttpRedirectResponse } from '@nestjs/common';
import type { Request, Response } from 'express';
import { UserService } from './user.service';

@Controller('/api/users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get('/hello')
  sayHello(@Query('name') name: string): string {
    return this.userService.sayHello(name || 'Guest');
  }

  @Get('/view/hello')
  viewHello(@Query('name') name: string, @Res() response: Response) {
    response.render('index.html', {
      title: 'Template Rendering with Mustache',
      name: name || 'Guest',
    });
  }
  @Get('/sample-response')
  @Header('Content-Type', 'application/json')
  @HttpCode(200)
  sampleResponse(): Record<string, string> {
    return { message: 'Sample response' };
  }

  @Get('/redirect')
  @Redirect()
  redirect(): HttpRedirectResponse {
    return { url: '/api/users/sample-response', statusCode: 302 };
  }

  @Get('/id/:id')
  getUserId(@Req() request: Request): string {
    return `Hello User with ID: ${request.params.id}`;
  }

  @Get('/name/:name')
  // eslint-disable-next-line @typescript-eslint/require-await
  async getUserName(
    @Param('name') name: string,
    @Query('age') age: number,
  ): Promise<string> {
    if (!age) {
      return `Hello User with Name: ${name}`;
    }
    return `Hello User with Name: ${name} and Age: ${age}`;
  }

  @Post()
  createUser() {
    return { message: 'User created successfully' };
  }

  @Get('/set-cookie')
  setCookie(
    @Query('email') email: string,
    @Res({ passthrough: true }) response: Response,
  ) {
    response.cookie('MY-SECURE-COOKIE', email, { httpOnly: true });
    response.status(200).send({ message: 'Cookie has been set' });
  }

  @Get('/get-cookie')
  getCookie(@Req() request: Request) {
    const cookieValue = request.cookies['MY-SECURE-COOKIE'] as string;
    return { cookieValue };
  }

  @Get('/sample')
  getUsers() {
    return { message: 'List of users' };
  }
}
