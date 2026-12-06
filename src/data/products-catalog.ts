/**
 * Product catalog for /products — bilingual copy + tech badges.
 * @see ./tech-icons for the `slug` values a badge may use.
 */

import {
	FAVICON_PNG_96,
	HANBO_LOGO_SRC,
	PHIBOON_TOUR_LOGO_SRC,
} from '../constants/site-assets';
import type { TechIconSlug } from './tech-icons';
import type { Locale } from '../i18n/path-utils';

export type { Locale };

export type TechBadge = { label: string; slug?: TechIconSlug };

export type ProductCatalogItem = {
	/** Anchor target on the catalog page (`#product-<id>`). Stable — do not rename. */
	id: string;
	/** URL segment for the detail page: /{loc}/products/<slug>. Stable — do not rename. */
	slug: string;
	order: number;
	prodUrl: string | null;
	/** Public path e.g. `/hanbo-logo.png` */
	logoSrc?: string;
	period: Record<Locale, string>;
	badge: Record<Locale, string>;
	title: Record<Locale, string>;
	summary: Record<Locale, string>;
	highlights: Record<Locale, string[]>;
	tech: TechBadge[];
	/** How many leading `tech` entries the home directory row shows. */
	homeTechCount?: number;
};

const catalog: ProductCatalogItem[] = [
	{
		id: 'hanbo',
		order: 1,
		prodUrl: 'https://hanbo.dolity.me/',
		slug: 'billing',
		logoSrc: HANBO_LOGO_SRC,
		period: { th: 'ก.ย. 2568 – ปัจจุบัน', en: 'Sep 2025 – Present' },
		badge: { th: 'Product', en: 'Product' },
		title: { th: 'Hanbo — หารบ่', en: 'Hanbo — bill splitter' },
		summary: {
			th: 'แอปหารบิลบนเว็บ (หารบ่): สแกนใบเสร็จด้วย Gemini OCR สร้าง QR PromptPay แจ้งเตือนผ่าน Web Push รองรับ Service Charge / VAT โฮสต์ที่ hanbo.dolity.me',
			en: 'Split bills on the web (Hanbo): Gemini receipt OCR, PromptPay QR, Web Push reminders, optional service charge/VAT—hosted at hanbo.dolity.me.',
		},
		highlights: {
			th: [
				'สร้างบิลและแยกค่าใช้จ่ายรายคน จัดการสถานะด้วย Pinia + Pinia Colada',
				'ถ่ายหรืออัปโหลดใบเสร็จ → Gemini (@google/genai) ดึงรายการอัตโนมัติ',
				'สรุปยอดและสร้าง QR PromptPay ต่อคน (uqr) ติดตามจ่าย/ยังไม่จ่าย',
				'ระบบยืนยันตัวตน Better Auth + แจ้งเตือน Web Push + OG Image แบบไดนามิก',
				'Nuxt 4 + Vue 3.5 + Drizzle ORM บน Cloudflare Workers พร้อมชุดทดสอบ Vitest & Playwright',
			],
			en: [
				'Per-item bill splitting with Pinia + Pinia Colada state and caching.',
				'Receipt upload → Gemini (@google/genai) OCR for automatic line extraction.',
				'Per-person settlement + PromptPay QR (uqr) with paid/unpaid tracking.',
				'Better Auth authentication, Web Push notifications, and dynamic OG images.',
				'Built on Nuxt 4, Vue 3.5, Drizzle ORM, Cloudflare Workers, tested with Vitest & Playwright.',
			],
		},
		homeTechCount: 5,
		tech: [
			{ slug: 'nuxt', label: 'Nuxt 4' },
			{ slug: 'vuedotjs', label: 'Vue 3' },
			{ slug: 'typescript', label: 'TypeScript' },
			{ slug: 'tailwindcss', label: 'Tailwind CSS' },
			{ slug: 'cloudflareworkers', label: 'Cloudflare Workers' },
			{ slug: 'bun', label: 'Bun' },
			{ slug: 'drizzle', label: 'Drizzle ORM' },
			{ slug: 'googlegemini', label: 'Gemini (@google/genai)' },
		],
	},
	{
		id: 'phiboontour',
		slug: 'phiboon-tour',
		order: 2,
		prodUrl: 'https://phiboontour.com/',
		logoSrc: PHIBOON_TOUR_LOGO_SRC,
		period: { th: 'ธ.ค. 2568 – ปัจจุบัน', en: 'Dec 2025 – Present' },
		badge: { th: 'Product', en: 'Product' },
		title: { th: 'ภิบูรณ์ทัวร์', en: 'Phiboon Tour' },
		summary: {
			th: 'เว็บไซต์โปรโมตบริการรถตู้ สายอุดรธานี–กรุงเทพ–ชลบุรี–ระยอง รองรับผู้โดยสาร ขนส่งมอเตอร์ไซค์ และขนส่งสินค้า',
			en: 'Landing site for Phiboon Tour van routes across Udon Thani, Bangkok, Chonburi, and Rayong—passenger, bike, and cargo.',
		},
		highlights: {
			th: [
				'รับส่งผู้โดยสาร รถตู้ปรับอากาศ',
				'บริการขนส่งมอเตอร์ไซค์และสินค้าทั่วไป',
				'สองภาษาไทย/อังกฤษ โหมดมืด/สว่าง',
				'แกลเลอรีภาพ แบบ carousel และ lightbox',
				'ช่องทางติดต่อ โทร Line QR Facebook',
			],
			en: [
				'Passenger van transport with AC.',
				'Motorcycle and general cargo shipping.',
				'Bilingual Thai/English UI with dark/light themes.',
				'Image gallery with carousel + lightbox.',
				'Phone, Line QR, and Facebook contact points.',
			],
		},
		homeTechCount: 6,
		tech: [
			{ slug: 'nuxt', label: 'Nuxt 4' },
			{ slug: 'vuedotjs', label: 'Vue.js' },
			{ slug: 'typescript', label: 'TypeScript' },
			{ slug: 'tailwindcss', label: 'Tailwind CSS' },
			{ slug: 'nuxt', label: 'Nuxt UI' },
			{ slug: 'cloudflareworkers', label: 'Cloudflare Workers' },
			{ slug: 'cloudflare', label: 'Cloudflare' },
			{ slug: 'bun', label: 'Bun' },
		],
	},
	{
		id: 'dolity',
		slug: 'dolity',
		order: 3,
		prodUrl: 'https://dolity.me',
		logoSrc: FAVICON_PNG_96,
		period: { th: 'พ.ค. 2569 – ปัจจุบัน', en: 'May 2026 – Present' },
		badge: { th: 'Hub / Portfolio', en: 'Hub / Portfolio' },
		title: { th: 'Dolity', en: 'Dolity' },
		summary: {
			th: 'เว็บที่คุณกำลังอ่านอยู่ รวมเรซูเม่ ผลงาน หน้าเกี่ยวกับ และช่องทางสนับสนุน — โหลดเร็ว สองภาษา',
			en: 'The site you are on: resume, work, about, and support — fast, bilingual, and hosted on Cloudflare.',
		},
		highlights: {
			th: [
				'เรซูเม่ที่แก้ได้จากไฟล์ Markdown ไม่ต้องแตะโค้ด',
				'หน้าผลงานที่ลิงก์ไปแอปจริงบนโดเมนย่อย',
				'สองภาษาเต็มรูปแบบ /th กับ /en',
				'ธีมสว่าง/มืด กับ command palette กด ⌘K',
				'prerender ทุกหน้า เสิร์ฟจาก Cloudflare edge',
			],
			en: [
				'A resume you edit as Markdown, without touching components.',
				'Work pages that link straight out to the live apps.',
				'Fully bilingual under /th and /en.',
				'Light and dark themes, plus a ⌘K command palette.',
				'Every page prerendered and served from the Cloudflare edge.',
			],
		},
		homeTechCount: 4,
		tech: [
			{ slug: 'astro', label: 'Astro' },
			{ slug: 'typescript', label: 'TypeScript' },
			{ slug: 'tailwindcss', label: 'Tailwind CSS' },
			{ slug: 'cloudflareworkers', label: 'Cloudflare Workers' },
			{ slug: 'cloudflare', label: 'Cloudflare' },
			{ slug: 'bun', label: 'Bun' },
		],
	},
];

export function getProductsSorted(): ProductCatalogItem[] {
	return [...catalog].sort((a, b) => a.order - b.order);
}
