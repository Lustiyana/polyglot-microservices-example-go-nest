import { Injectable, NotFoundException } from '@nestjs/common';
import { v4 as uuidv4 } from 'uuid';
import { User, CreateUserDto, UpdateUserDto, DeleteUserResponse } from './interfaces/user.interface';

@Injectable()
export class UsersService {
  // In-memory storage
  private users: Map<string, User> = new Map();

  constructor() {
    // Seed data
    this.seedData();
  }

  private seedData() {
    const sampleUsers = [
      { name: 'John Doe', email: 'john@example.com', age: 30 },
      { name: 'Jane Smith', email: 'jane@example.com', age: 25 },
      { name: 'Bob Johnson', email: 'bob@example.com', age: 35 },
    ];

    sampleUsers.forEach(user => {
      const id = uuidv4();
      this.users.set(id, {
        id,
        ...user,
        createdAt: new Date().toISOString(),
      });
    });

    console.log(`Seeded ${this.users.size} users`);
  }

  createUser(data: CreateUserDto): User {
    const id = uuidv4();
    const user: User = {
      id,
      name: data.name,
      email: data.email,
      age: data.age,
      createdAt: new Date().toISOString(),
    };

    this.users.set(id, user);
    return user;
  }

  getUser(id: string): User {
    const user = this.users.get(id);
    if (!user) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }
    return user;
  }

  getAllUsers(): User[] {
    return Array.from(this.users.values());
  }

  updateUser(id: string, data: UpdateUserDto): User {
    const user = this.users.get(id);
    if (!user) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }

    const updatedUser: User = {
      ...user,
      name: data.name,
      email: data.email,
      age: data.age,
    };

    this.users.set(id, updatedUser);
    return updatedUser;
  }

  deleteUser(id: string): DeleteUserResponse {
    const exists = this.users.has(id);
    if (!exists) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }

    this.users.delete(id);
    return {
      success: true,
      message: `User with ID ${id} deleted successfully`,
    };
  }
}