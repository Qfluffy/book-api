export type EquipmentType = 'camera' | 'laptop' | 'sensor' | 'projector';
export type EquipmentStatus = 'available' | 'borrowed' | 'repair';

export type Equipment = {
  id: number;
  name: string;
  type: EquipmentType;
  status: EquipmentStatus;
  pricePerDay: number;
  year: number;
};

export const equipments: Equipment[] = [
  { id: 1, name: 'Sony Alpha A7 IV Mirrorless Camera', type: 'camera', status: 'available', pricePerDay: 800, year: 2566 },
  { id: 2, name: 'MacBook Pro 16 M3 Max', type: 'laptop', status: 'borrowed', pricePerDay: 1200, year: 2567 },
  { id: 3, name: 'Raspberry Pi 5 Starter Kit', type: 'sensor', status: 'available', pricePerDay: 150, year: 2567 },
  { id: 4, name: 'Epson EB-2250U Laser Projector', type: 'projector', status: 'repair', pricePerDay: 650, year: 2564 },
  { id: 5, name: 'Canon EOS R6 Mark II', type: 'camera', status: 'available', pricePerDay: 750, year: 2566 },
  { id: 6, name: 'ThinkPad X1 Carbon Gen 11', type: 'laptop', status: 'available', pricePerDay: 900, year: 2566 },
  { id: 7, name: 'Ultrasonic & LiDAR Sensor Array', type: 'sensor', status: 'borrowed', pricePerDay: 200, year: 2565 },
  { id: 8, name: 'BenQ TK850i 4K Projector', type: 'projector', status: 'available', pricePerDay: 700, year: 2565 },
  { id: 9, name: 'Thermal & CO2 Environment Sensor', type: 'sensor', status: 'available', pricePerDay: 180, year: 2568 },
  { id: 10, name: 'Dell Precision 5680 Workstation', type: 'laptop', status: 'repair', pricePerDay: 1500, year: 2567 },
];