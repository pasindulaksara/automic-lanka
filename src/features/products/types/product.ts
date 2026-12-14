import { categories } from '@/data/site';

/** Category data is currently editorial content, not verified live inventory. */
export type ProductCategory = (typeof categories)[number];
