import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';

@Controller()
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @MessagePattern('create_user')
  async create(@Payload() createUserDto: CreateUserDto) {
    return this.usersService.create(createUserDto);
  }

  @MessagePattern('find_all_users')
  async findAll() {
    return this.usersService.findAll();
  }

  @MessagePattern('find_user')
  async findOne(@Payload() data: { id: string }) {
    return this.usersService.findOne(data.id);
  }
}
