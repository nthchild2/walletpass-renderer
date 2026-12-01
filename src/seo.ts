/**
 * Title, description and canonical URL for each page (route.ts), so search engines and link previews
 * see what the page is about. index.html carries the same tags for "/" before the app starts; the
 * app updates them on every route change. public/sitemap.xml lists the same pages.
 */
import { VARIANTS } from './pass/guide';
import { variantSlug, type Route } from './route';

export const SITE_URL = 'https://walletpass-renderer.vercel.app';
const NAME = 'Pass Renderer';

export interface PageMeta {
  title: string;
  description: string;
  path: string;
}

export function pageMeta(route: Route): PageMeta {
  if (route.tab === 'json') {
    return {
      title: `pass.json editor · ${NAME}`,
      description: 'Edit an Apple Wallet pass.json by hand and see the pass update live, in the browser.',
      path: '/json',
    };
  }
  if (route.tab === 'guide') {
    const variant = route.variant ? VARIANTS.find((v) => variantSlug(v.id) === route.variant) : undefined;
    if (variant) {
      return {
        title: `${variant.title} layout · Apple Wallet pass guide · ${NAME}`,
        description: `${variant.summary} Every slot labelled with its pass.json key, field limits and image sizes.`,
        path: `/guide/${variantSlug(variant.id)}`,
      };
    }
    return {
      title: `Apple Wallet pass layout guide · ${NAME}`,
      description:
        'How each Apple Wallet pass style lays out: boarding pass, coupon, event ticket, store card and generic. Field limits, images, pass.json keys and the field dictionary.',
      path: '/guide',
    };
  }
  return {
    title: `${NAME} · Preview Apple Wallet passes in the browser`,
    description:
      'Open a .pkpass or pass.json and see it as Apple Wallet draws it, at real size: boarding passes, coupons, event tickets, store cards and generic passes. Nothing is uploaded.',
    path: '/',
  };
}

/** Updates <title>, the description, canonical and Open Graph tags in place. */
export function applyMeta(meta: PageMeta) {
  const url = SITE_URL + meta.path;
  document.title = meta.title;
  setAttr('meta[name="description"]', 'content', meta.description);
  setAttr('link[rel="canonical"]', 'href', url);
  setAttr('meta[property="og:title"]', 'content', meta.title);
  setAttr('meta[property="og:description"]', 'content', meta.description);
  setAttr('meta[property="og:url"]', 'content', url);
}

function setAttr(selector: string, attr: string, value: string) {
  document.head.querySelector(selector)?.setAttribute(attr, value);
}
