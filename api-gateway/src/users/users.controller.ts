import { Controller, Get, Post, Body, Param, Inject } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';

@Controller('users')
export class UsersController {
  constructor(@Inject('USER_SERVICE') private readonly userClient: ClientProxy) {}

  @Post()
  async create(@Body() createUserDto: { email: string; name: string }) {
    return firstValueFrom(this.userClient.send('create_user', createUserDto));
  }

  @Get()
  async findAll() {
    return firstValueFrom(this.userClient.send('find_all_users', {}));
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return firstValueFrom(this.userClient.send('find_user', { id }));
  }
}
