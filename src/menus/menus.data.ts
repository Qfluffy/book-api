export type MenuCategory = 'rice' | 'noodle' | 'drink' | 'dessert';

export type Menu = {
  id: number;
  name: string;
  shop: string;
  category: MenuCategory;
  price: number;
  spicyLevel: number;
};

export const menus: Menu[] = [
  { id: 1, name: 'ข้าวกะเพราหมูสับไข่ดาว', shop: 'ครัวคุณแม่', category: 'rice', price: 55, spicyLevel: 3 },
  { id: 2, name: 'ก๋วยเตี๋ยวเรือหมูน้ำตก', shop: 'เรือทองคำ', category: 'noodle', price: 50, spicyLevel: 2 },
  { id: 3, name: 'ชาเย็นนมสด', shop: 'ชงเจริญ', category: 'drink', price: 35, spicyLevel: 0 },
  { id: 4, name: 'บัวลอยไข่หวาน', shop: 'หวานใจโรงอาหาร', category: 'dessert', price: 40, spicyLevel: 0 },
  { id: 5, name: 'ข้าวหมูกรอบคั่วพริกเกลือ', shop: 'ครัวคุณแม่', category: 'rice', price: 65, spicyLevel: 4 },
  { id: 6, name: 'บะหมี่เกี๊ยวหมูแดง', shop: 'เรือทองคำ', category: 'noodle', price: 55, spicyLevel: 1 },
  { id: 7, name: 'อเมริกาโน่เย็น', shop: 'ชงเจริญ', category: 'drink', price: 45, spicyLevel: 0 },
  { id: 8, name: 'ข้าวเหนียวมะม่วง', shop: 'หวานใจโรงอาหาร', category: 'dessert', price: 60, spicyLevel: 0 },
  { id: 9, name: 'ข้าวคลุกกะปิ', shop: 'ครัวคุณแม่', category: 'rice', price: 60, spicyLevel: 2 },
  { id: 10, name: 'ก๋วยเตี๋ยวต้มยำทะเล', shop: 'แซ่บสะใจ', category: 'noodle', price: 70, spicyLevel: 5 },
];