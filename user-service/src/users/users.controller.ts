import { Controller } from '@nestjs/common';
import { GrpcMethod } from '@nestjs/microservices';
import { UsersService } from './users.service';

@Controller()
export class UsersController {
  constructor(private readonly usersService: UsersService) { }

  @GrpcMethod('UserService', 'CreateUser')
  createUser(data: { name: string; email: string; age: number }) {
    return this.usersService.createUser(data);
  }

  @GrpcMethod('UserService', 'GetUser')
  getUser(data: { id: string }) {
    return this.usersService.getUser(data.id);
  }

  @GrpcMethod('UserService', 'GetAllUsers')
  getAllUsers() {
    const users = this.usersService.getAllUsers();
    return { users };
  }

  @GrpcMethod('UserService', 'UpdateUser')
  updateUser(data: { id: string; name: string; email: string; age: number }) {
    const { id, ...updateData } = data;
    return this.usersService.updateUser(id, updateData);
  }

  @GrpcMethod('UserService', 'DeleteUser')
  deleteUser(data: { id: string }) {
    return this.usersService.deleteUser(data.id);
  }
}