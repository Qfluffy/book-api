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
import { EquipmentsService } from './equipments.service.js';
import { CreateEquipmentDto, UpdateEquipmentDto } from './dto/create-equipment.dto.js';
import type { EquipmentStatus, EquipmentType } from './equipments.data.js';

const MAX_LIMIT = 50;
const ALLOWED_TYPES: EquipmentType[] = ['camera', 'laptop', 'sensor', 'projector'];
const ALLOWED_STATUSES: EquipmentStatus[] = ['available', 'borrowed', 'repair'];

function validateEquipmentPayload(
  payload: Partial<CreateEquipmentDto>,
  isCreate: boolean,
) {
  if (isCreate || payload.name !== undefined) {
    if (
      typeof payload.name !== 'string' ||
      payload.name.trim().length < 1 ||
      payload.name.length > 120
    ) {
      throw new BadRequestException('name ต้องเป็นข้อความความยาว 1 ถึง 120 อักขระ');
    }
  }

  if (isCreate || payload.type !== undefined) {
    if (!payload.type || !ALLOWED_TYPES.includes(payload.type)) {
      throw new BadRequestException(
        `type ต้องเป็นหนึ่งใน: ${ALLOWED_TYPES.join(', ')}`,
      );
    }
  }

  if (isCreate || payload.status !== undefined) {
    if (!payload.status || !ALLOWED_STATUSES.includes(payload.status)) {
      throw new BadRequestException(
        `status ต้องเป็นหนึ่งใน: ${ALLOWED_STATUSES.join(', ')}`,
      );
    }
  }

  if (isCreate || payload.pricePerDay !== undefined) {
    if (
      typeof payload.pricePerDay !== 'number' ||
      !Number.isInteger(payload.pricePerDay) ||
      payload.pricePerDay < 0 ||
      payload.pricePerDay > 5000
    ) {
      throw new BadRequestException('pricePerDay ต้องเป็นจำนวนเต็มตั้งแต่ 0 ถึง 5000');
    }
  }

  if (isCreate || payload.year !== undefined) {
    if (
      typeof payload.year !== 'number' ||
      !Number.isInteger(payload.year) ||
      payload.year < 2550 ||
      payload.year > 2569
    ) {
      throw new BadRequestException('year ต้องเป็นจำนวนเต็มตั้งแต่ 2550 ถึง 2569');
    }
  }
}

@Controller({ path: 'equipments', version: '1' })
export class EquipmentsController {
  constructor(private readonly equipmentsService: EquipmentsService) {}

  @Get()
  findAll(
    @Query('type') type?: string,
    @Query('status') status?: string,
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

    let validType: EquipmentType | undefined;
    if (type !== undefined) {
      if (!ALLOWED_TYPES.includes(type as EquipmentType)) {
        throw new BadRequestException(`type ต้องเป็นหนึ่งใน: ${ALLOWED_TYPES.join(', ')}`);
      }
      validType = type as EquipmentType;
    }

    let validStatus: EquipmentStatus | undefined;
    if (status !== undefined) {
      if (!ALLOWED_STATUSES.includes(status as EquipmentStatus)) {
        throw new BadRequestException(
          `status ต้องเป็นหนึ่งใน: ${ALLOWED_STATUSES.join(', ')}`,
        );
      }
      validStatus = status as EquipmentStatus;
    }

    return this.equipmentsService.findAll(validType, validStatus, pageNumber, limitNumber);
  }

  @Get('search')
  search(@Query('q') q?: string) {
    if (!q || q.trim() === '') {
      throw new BadRequestException('ต้องระบุคำค้น q ใน Query String');
    }
    return { data: this.equipmentsService.search(q) };
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.equipmentsService.findOne(id);
  }

  @Post()
  create(@Body() dto: CreateEquipmentDto) {
    validateEquipmentPayload(dto, true);
    return this.equipmentsService.create(dto);
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateEquipmentDto) {
    validateEquipmentPayload(dto, false);
    return this.equipmentsService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number): void {
    this.equipmentsService.remove(id);
  }
}