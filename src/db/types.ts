export type DbCategory = {
  slug: string;
  name: string;
  sortOrder: number;
};

export type DbMenuItem = {
  id?: string;
  categorySlug: string;
  name: string;
  description: string;
  priceCents: number;
  sortOrder: number;
};
