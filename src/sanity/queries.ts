import { defineQuery } from 'next-sanity';

// Fetch the 3 most recent news articles
export const GET_LATEST_NEWS = defineQuery(`
  *[_type == "news"] | order(publishedAt desc)[0...3] {
    _id,
    title,
    "slug": slug.current,
    publishedAt,
    category,
    excerpt,
    "imageUrl": mainImage.asset->url
  }
`);

// Fetch all venues
export const GET_ALL_VENUES = defineQuery(`
  *[_type == "venue"] | order(name asc) {
    _id,
    name,
    capacity,
    location,
    description,
    "imageUrl": image.asset->url
  }
`);

// Fetch all featured players
export const GET_FEATURED_PLAYERS = defineQuery(`
  *[_type == "player"] | order(order asc) {
    _id,
    name,
    role,
    stats,
    bio,
    "imageUrl": image.asset->url
  }
`);

// Fetch all officials
export const GET_OFFICIALS = defineQuery(`
  *[_type == "official"] | order(order asc) {
    _id,
    name,
    role,
    quote,
    "imageUrl": image.asset->url
  }
`);

// Fetch gallery images
export const GET_GALLERY_IMAGES = defineQuery(`
  *[_type == "gallery"] | order(date desc) {
    _id,
    title,
    date,
    description,
    "imageUrl": image.asset->url
  }
`);

// Fetch site settings
export const GET_SITE_SETTINGS = defineQuery(`
  *[_type == "siteSettings"][0] {
    contactEmail,
    contactPhone,
    address,
    facebookUrl,
    twitterUrl,
    instagramUrl,
    "aboutImages": aboutImages[].asset->url
  }
`);

// Fetch tournaments
export const GET_TOURNAMENTS = defineQuery(`
  *[_type == "tournaments"] | order(order asc) {
    _id,
    name,
    tag,
    description,
    "imageUrl": image.asset->url
  }
`);

// Fetch fixtures
export const GET_FIXTURES = defineQuery(`
  *[_type == "fixture"] | order(date asc) {
    _id,
    tournament,
    tournamentCategory,
    team1,
    team2,
    date,
    time,
    venue,
    status,
    result
  }
`);
