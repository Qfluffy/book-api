export type MeetingRoom = 'R301' | 'R302' | 'R401' | 'R402';

export type Booking = {
  id: number;
  room: MeetingRoom;
  bookedBy: string;
  date: string; // YYYY-MM-DD
  startHour: number; // 8..18
  hours: number; // 1..4
};

export const bookings: Booking[] = [
  { id: 1, room: 'R301', bookedBy: 'อนันตยา อุ่นใจ', date: '2026-12-12', startHour: 9, hours: 2 },
  { id: 2, room: 'R302', bookedBy: 'ธนกฤต วงศ์เรือง', date: '2026-12-12', startHour: 13, hours: 3 },
  { id: 3, room: 'R401', bookedBy: 'ปวีณา สุขเจริญ', date: '2026-12-13', startHour: 10, hours: 2 },
  { id: 4, room: 'R402', bookedBy: 'อนุชา พรหมมา', date: '2026-12-13', startHour: 14, hours: 1 },
  { id: 5, room: 'R301', bookedBy: 'สิรินทร์ ใจงาม', date: '2026-12-14', startHour: 8, hours: 4 },
  { id: 6, room: 'R302', bookedBy: 'ชวกร ดำรงค์', date: '2026-12-14', startHour: 11, hours: 2 },
  { id: 7, room: 'R401', bookedBy: 'อนันตยา อุ่นใจ', date: '2026-12-15', startHour: 15, hours: 2 },
  { id: 8, room: 'R402', bookedBy: 'ธนกฤต วงศ์เรือง', date: '2026-12-15', startHour: 9, hours: 3 },
  { id: 9, room: 'R301', bookedBy: 'ปวีณา สุขเจริญ', date: '2026-12-16', startHour: 13, hours: 2 },
  { id: 10, room: 'R302', bookedBy: 'อนุชา พรหมมา', date: '2026-12-16', startHour: 16, hours: 2 },
];