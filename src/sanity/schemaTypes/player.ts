import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'player',
  title: 'Featured Players',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'role',
      title: 'Role',
      type: 'string',
      options: {
        list: [
          { title: 'Batsman', value: 'Batsman' },
          { title: 'Bowler', value: 'Bowler' },
          { title: 'All-Rounder', value: 'All-Rounder' },
          { title: 'Wicket Keeper', value: 'Wicket Keeper' },
        ],
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'stats',
      title: 'Key Statistics',
      type: 'array',
      of: [{
        type: 'object',
        fields: [
          { name: 'label', type: 'string', title: 'Label (e.g. Matches, Runs, Wickets)' },
          { name: 'value', type: 'string', title: 'Value (e.g. 150, 45)' }
        ]
      }]
    }),
    defineField({
      name: 'bio',
      title: 'Biography',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'image',
      title: 'Image',
      type: 'image',
      options: { hotspot: true },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'order',
      title: 'Display Order',
      type: 'number',
      description: 'Lower numbers appear first',
    }),
  ],
})
