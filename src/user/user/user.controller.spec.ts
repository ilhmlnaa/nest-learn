import { Test, TestingModule } from '@nestjs/testing';
import { UserController } from './user.controller';
import * as httpMock from 'node-mocks-http';
import { UserService } from './user.service';

describe('UserController', () => {
  let controller: UserController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [UserController],
      providers: [UserService],
    }).compile();

    controller = module.get<UserController>(UserController);
  });

  it('should can be only say hello with name', () => {
    const response = controller.sayHello('Jane');
    expect(response).toBe('Hello, Jane!');
  });

  it('should can say hello', async () => {
    const response = await controller.getUserName('John', 25);
    expect(response).toBe('Hello User with Name: John and Age: 25');
  });
  // eslint-disable-next-line @typescript-eslint/require-await
  it('should can view template', async () => {
    const response = httpMock.createResponse();
    controller.viewHello('Alice', response);

    expect(response._getRenderView()).toBe('index.html');
    expect(response._getRenderData()).toEqual({
      title: 'Template Rendering with Mustache',
      name: 'Alice',
    });
  });
});
