export interface Category {
  name: string;
  image: string;
}

export interface Collection {
  title: string;
  count: number;
  images: string[];
}

export interface Creator {
  username: string;
  avatar: string;
  works: string[];
  storeType: "Featured Store" | "Regular Market";
}

export interface BlogSlide {
  label: string;
  title: string;
  author: string;
  date: string;
  image: string;
}

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterColumn {
  heading: string;
  links: FooterLink[];
}

export interface ContactRow {
  icon: string;
  label: string;
  href: string;
}
