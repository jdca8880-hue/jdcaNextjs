import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'fixture',
  title: 'Fixtures & Results',
  type: 'document',
  fields: [
    defineField({
      name: 'tournament',
      title: 'Tournament Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'tournamentCategory',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          { title: 'Senior', value: 'senior' },
          { title: 'Junior', value: 'junior' },
          { title: 'Women\'s', value: 'womens' },
          { title: 'Club', value: 'club' },
          { title: 'T20', value: 't20' },
        ],
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'team1',
      title: 'Team 1',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'team2',
      title: 'Team 2',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'date',
      title: 'Match Date',
      type: 'string', // Storing as string for display format like "14 Nov 2026"
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'time',
      title: 'Match Time (e.g. 09:30 IST)',
      type: 'string',
    }),
    defineField({
      name: 'venue',
      title: 'Venue',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'status',
      title: 'Status',
      type: 'string',
      options: {
        list: [
          { title: 'Upcoming', value: 'Upcoming' },
          { title: 'Live', value: 'Live' },
          { title: 'Completed', value: 'Completed' },
        ],
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'result',
      title: 'Result / Live Score',
      type: 'string',
      description: 'e.g. "Jabalpur won by 8 wkts" or "-" if upcoming',
    }),
  ],
})
