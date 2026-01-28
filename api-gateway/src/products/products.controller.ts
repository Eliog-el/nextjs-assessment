import { Controller, Get, Post, Body, Param, Inject } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';

@Controller('products')
export class ProductsController {
  constructor(@Inject('PRODUCT_SERVICE') private readonly productClient: ClientProxy) {}

  @Post()
  async create(@Body() createProductDto: { name: string; price: number; description?: string }) {
    return firstValueFrom(this.productClient.send('create_product', createProductDto));
  }

  @Get()
  async findAll() {
    return firstValueFrom(this.productClient.send('find_all_products', {}));
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return firstValueFrom(this.productClient.send('find_product', { id }));
  }
}
