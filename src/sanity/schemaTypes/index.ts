import { type SchemaTypeDefinition } from 'sanity'
import news from './news'
import venue from './venue'
import player from './player'
import official from './official'
import gallery from './gallery'
import siteSettings from './siteSettings'
import tournament from './tournament'
import fixture from './fixture'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [news, venue, player, official, gallery, siteSettings, tournament, fixture],
}
