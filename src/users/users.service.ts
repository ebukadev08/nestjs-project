import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user-dto';
import { UpdateUserDto } from './dto/update-user';

@Injectable()
export class UsersService {
  private users = [
    {
      id: 1,
      name: 'John Doe',
      email: 'john@example.com',
      role: 'admin',
    },
    {
      id: 2,
      name: 'Sarah Jones',
      email: 'sarah@example.com',
      role: 'engineer',
    },
    {
      id: 3,
      name: 'Mike Brown',
      email: 'mike@example.com',
      role: 'intern',
    },
    {
      id: 4,
      name: 'Linda Smith',
      email: 'linda@example.com',
      role: 'engineer',
    },
    {
      id: 5,
      name: 'David Wilson',
      email: 'david@example.com',
      role: 'admin',
    },
  ];

  findAll(role?: 'intern' | 'engineer' | 'admin') {
    if (role) {
      const roleArray = this.users.filter((user) => user.role === role);
      if (roleArray.length === 0) throw new NotFoundException('role not found');
      return roleArray;
    }
    return this.users;
  }

  findOne(id: number) {
    const user = this.users.find((user) => user.id === id);
    if (!user) {
      throw new NotFoundException('User not found');
    }
    return user;
  }

  create(createUser: CreateUserDto) {
    const usersByHighestId = [...this.users].sort((a, b) => b.id - a.id);
    const newUser = {
      id: usersByHighestId[0].id + 1,
      ...createUser,
    };
    this.users.push(newUser);
    return newUser;
  }

  update(id: number, updateUser: UpdateUserDto) {
    this.users = this.users.map((user) => {
      if (user.id === id) {
        return { ...user, ...updateUser };
      }
      return user;
    });
    return this.findOne(id);
  }

  delete(id: number) {
    const removedUser = this.findOne(id);
    this.users = this.users.filter((user) => user.id !== id);
    return removedUser;
  }
}
