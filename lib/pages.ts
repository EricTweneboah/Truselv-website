import pages from '@/content/pages.json';
export type Block = {type:string;text?:string;src?:string;alt?:string;href?:string;items?:string[];ordered?:boolean;rows?:string[][];question?:string;answer?:string};
export type PageContent = {title:string;description:string;sections:{id:string;blocks:Block[]}[]};
export const pageContent = pages as Record<string,PageContent>;
export const slugs = Object.keys(pageContent).filter(slug=>slug!=='index');
