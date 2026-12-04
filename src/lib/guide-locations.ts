import type { Locale } from '@/i18n/routing';

type Localized = Record<Locale, string>;
type GuideLocation = { name: string; address: string; management: Localized; access: Localized };

const text = (es: string, en: string, zh: string): Localized => ({ es, en, zh });
const city = text('Ayuntamiento de Madrid · espacio público', 'Madrid City Council · public space', '马德里市政府管理的公共空间');
const outdoor = text('Acceso exterior gratuito', 'Free outdoor access', '室外免费参观');
const business = text('El establecimiento fija los horarios de atención y los precios.', 'The business sets its opening hours and prices.', '营业时间及价格由商家安排。');

export const guideLocations: Partial<Record<string, GuideLocation>> = {
  'puerta-del-sol': { name: 'Puerta del Sol', address: 'Puerta del Sol', management: city, access: outdoor },
  'kilometro-cero': { name: 'Kilómetro Cero', address: 'Puerta del Sol, 7', management: city, access: outdoor },
  'plaza-mayor-desde-sol': { name: 'Plaza Mayor', address: 'Plaza Mayor', management: city, access: outdoor },
  'casa-labra': { name: 'Casa Labra', address: 'Calle de Tetuán, 12', management: business, access: text('Taberna y restaurante con servicio propio.', 'Tavern and restaurant with separate service arrangements.', '小酒馆和餐厅各有服务安排。') },
  'mercado-san-miguel': { name: 'Mercado de San Miguel', address: 'Plaza de San Miguel, s/n', management: text('El mercado gestiona el recinto y cada puesto atiende a sus clientes.', 'The market operates the venue, and stalls serve customers individually.', '市场负责场地运营，各摊位独立接待顾客。'), access: text('Entrada libre; cada puesto fija sus precios.', 'Free entry. Vendors set their own prices.', '免费入场，各摊位自行定价。') },
  'la-mallorquina': { name: 'Pastelería La Mallorquina', address: 'Puerta del Sol, 8', management: business, access: text('Pastelería y salón de té.', 'Bakery and tea room.', '糕点店与茶室。') },
  'chocolateria-san-gines': { name: 'Chocolatería San Ginés', address: 'Pasadizo de San Ginés, 5', management: business, access: text('Chocolatería con servicio de mesa y pedidos para llevar.', 'Chocolate shop with table service and takeaway.', '巧克力店提供堂食，也可外带。') },
};
