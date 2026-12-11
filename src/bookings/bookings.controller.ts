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
import { BookingsService } from './bookings.service.js';
import { CreateBookingDto, UpdateBookingDto } from './dto/create-booking.dto.js';
import type { MeetingRoom } from './bookings.data.js';

const MAX_LIMIT = 50;
const ALLOWED_ROOMS: MeetingRoom[] = ['R301', 'R302', 'R401', 'R402'];
const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;

function isValidDateString(value: string): boolean {
  if (!DATE_REGEX.test(value)) return false;
  const [year, month, day] = value.split('-').map(Number);
  const parsed = new Date(Date.UTC(year, month - 1, day));
  return (
    parsed.getUTCFullYear() === year &&
    parsed.getUTCMonth() === month - 1 &&
    parsed.getUTCDate() === day
  );
}

function validateBookingPayload(
  payload: Partial<CreateBookingDto>,
  isCreate: boolean,
) {
  if (isCreate || payload.room !== undefined) {
    if (!payload.room || !ALLOWED_ROOMS.includes(payload.room)) {
      throw new BadRequestException(
        `room ต้องเป็นหนึ่งใน: ${ALLOWED_ROOMS.join(', ')}`,
      );
    }
  }

  if (isCreate || payload.bookedBy !== undefined) {
    if (
      typeof payload.bookedBy !== 'string' ||
      payload.bookedBy.trim().length < 1 ||
      payload.bookedBy.length > 80
    ) {
      throw new BadRequestException('bookedBy ต้องเป็นข้อความความยาว 1 ถึง 80 อักขระ');
    }
  }

  if (isCreate || payload.date !== undefined) {
    if (typeof payload.date !== 'string' || !isValidDateString(payload.date)) {
      throw new BadRequestException('date ต้องเป็นข้อความรูปแบบ YYYY-MM-DD ที่ถูกต้อง');
    }
  }

  if (isCreate || payload.startHour !== undefined) {
    if (
      typeof payload.startHour !== 'number' ||
      !Number.isInteger(payload.startHour) ||
      payload.startHour < 8 ||
      payload.startHour > 18
    ) {
      throw new BadRequestException('startHour ต้องเป็นจำนวนเต็มตั้งแต่ 8 ถึง 18');
    }
  }

  if (isCreate || payload.hours !== undefined) {
    if (
      typeof payload.hours !== 'number' ||
      !Number.isInteger(payload.hours) ||
      payload.hours < 1 ||
      payload.hours > 4
    ) {
      throw new BadRequestException('hours ต้องเป็นจำนวนเต็มตั้งแต่ 1 ถึง 4');
    }
  }
}

@Controller({ path: 'bookings', version: '1' })
export class BookingsController {
  constructor(private readonly bookingsService: BookingsService) {}

  @Get()
  findAll(
    @Query('room') room?: string,
    @Query('date') date?: string,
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

    let validRoom: MeetingRoom | undefined;
    if (room !== undefined) {
      if (!ALLOWED_ROOMS.includes(room as MeetingRoom)) {
        throw new BadRequestException(`room ต้องเป็นหนึ่งใน: ${ALLOWED_ROOMS.join(', ')}`);
      }
      validRoom = room as MeetingRoom;
    }

    if (date !== undefined && !isValidDateString(date)) {
      throw new BadRequestException('date ต้องเป็นข้อความรูปแบบ YYYY-MM-DD');
    }

    return this.bookingsService.findAll(validRoom, date, pageNumber, limitNumber);
  }

  @Get('search')
  search(@Query('q') q?: string) {
    if (!q || q.trim() === '') {
      throw new BadRequestException('ต้องระบุคำค้น q ใน Query String');
    }
    return { data: this.bookingsService.search(q) };
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.bookingsService.findOne(id);
  }

  @Post()
  create(@Body() dto: CreateBookingDto) {
    validateBookingPayload(dto, true);
    return this.bookingsService.create(dto as any);
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateBookingDto) {
    validateBookingPayload(dto, false);
    return this.bookingsService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number): void {
    this.bookingsService.remove(id);
  }
}