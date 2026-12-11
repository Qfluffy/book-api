import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { MenusService } from './menus.service.js';
import { CreateMenuDto, UpdateMenuDto } from './dto/create-menu.dto.js';
import type { MenuCategory } from './menus.data.js';

const MAX_LIMIT = 50;
const ALLOWED_CATEGORIES: MenuCategory[] = ['rice', 'noodle', 'drink', 'dessert'];

function validateMenuPayload(payload: Partial<CreateMenuDto>, isCreate: boolean) {
  if (isCreate || payload.name !== undefined) {
    if (
      typeof payload.name !== 'string' ||
      payload.name.trim().length < 1 ||
      payload.name.length > 120
    ) {
      throw new BadRequestException('name ต้องเป็นข้อความความยาว 1 ถึง 120 อักขระ');
    }
  }

  if (isCreate || payload.shop !== undefined) {
    if (
      typeof payload.shop !== 'string' ||
      payload.shop.trim().length < 1 ||
      payload.shop.length > 60
    ) {
      throw new BadRequestException('shop ต้องเป็นข้อความความยาว 1 ถึง 60 อักขระ');
    }
  }

  if (isCreate || payload.category !== undefined) {
    if (!payload.category || !ALLOWED_CATEGORIES.includes(payload.category)) {
      throw new BadRequestException(
        `category ต้องเป็นหนึ่งใน: ${ALLOWED_CATEGORIES.join(', ')}`,
      );
    }
  }

  if (isCreate || payload.price !== undefined) {
    if (
      typeof payload.price !== 'number' ||
      !Number.isInteger(payload.price) ||
      payload.price < 10 ||
      payload.price > 500
    ) {
      throw new BadRequestException('price ต้องเป็นจำนวนเต็มตั้งแต่ 10 ถึง 500');
    }
  }

  if (isCreate || payload.spicyLevel !== undefined) {
    if (
      typeof payload.spicyLevel !== 'number' ||
      !Number.isInteger(payload.spicyLevel) ||
      payload.spicyLevel < 0 ||
      payload.spicyLevel > 5
    ) {
      throw new BadRequestException('spicyLevel ต้องเป็นจำนวนเต็มตั้งแต่ 0 ถึง 5');
    }
  }
}

@Controller({ path: 'menus', version: '1' })
export class MenusController {
  constructor(private readonly menusService: MenusService) {}

  @Get()
  findAll(
    @Query('shop') shop?: string,
    @Query('maxPrice') maxPrice?: string,
    @Query('page') page = '1',
    @Query('limit') limit = '10',
  ) {
    const pageNumber = Number(page);
    const limitNumber = Number(limit);

    if (!Number.isInteger(pageNumber) || pageNumber < 1) {
      throw new BadRequestException('page ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป');
    }
    if (!Number.isInteger(limitNumber) || limitNumber < 1 || limitNumber > MAX_LIMIT) {
      throw new BadRequestException(`limit ต้องเป็นจำนวนเต็มระหว่าง 1 ถึง ${MAX_LIMIT}`);
    }

    let maxPriceNumber: number | undefined;
    if (maxPrice !== undefined) {
      maxPriceNumber = Number(maxPrice);
      if (!Number.isInteger(maxPriceNumber) || maxPriceNumber < 0) {
        throw new BadRequestException('maxPrice ต้องเป็นจำนวนเต็มตั้งแต่ 0 ขึ้นไป');
      }
    }

    return this.menusService.findAll(shop, maxPriceNumber, pageNumber, limitNumber);
  }

  @Get('search')
  search(@Query('q') q?: string) {
    if (!q || q.trim() === '') {
      throw new BadRequestException('ต้องระบุคำค้น q ใน Query String');
    }
    return { data: this.menusService.search(q) };
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.menusService.findOne(id);
  }

  @Post()
  create(@Body() dto: CreateMenuDto) {
    validateMenuPayload(dto, true);
    return this.menusService.create(dto as any);
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateMenuDto) {
    validateMenuPayload(dto, false);
    return this.menusService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number): void {
    this.menusService.remove(id);
  }
}