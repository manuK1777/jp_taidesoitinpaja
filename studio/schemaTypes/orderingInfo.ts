import {defineType, defineField, defineArrayMember} from 'sanity'

export default defineType({
  name: 'orderingInfo',
  title: 'Ordering & Payment',
  type: 'document',
  description:
    'How buyers order and pay. Shown on the Contact page, under the inquiry button on every instrument, and at the top of the Instruments page.',
  fields: [
    defineField({
      name: 'shortNote',
      title: 'Line under the inquiry button (Instrument detail page)',
      type: 'string',
      description:
        'One short sentence under the "Inquire about this instrument" button, e.g. "Pay by PayPal, Wise, MobilePay or bank transfer. Shipping is calculated for your location." A "How ordering works" link is added automatically.',
      validation: (Rule) => Rule.max(160).warning('Keep it short: about 160 characters or fewer.'),
    }),
    defineField({
      name: 'listingNote',
      title: 'Line on the Instruments page',
      type: 'string',
      description:
        'One or two sentences shown above the list of instruments. A "How ordering works" link is added automatically.',
      validation: (Rule) => Rule.max(240).warning('Keep it short: about 240 characters or fewer.'),
    }),
    defineField({
      name: 'body',
      title: 'How ordering works (Contact page)',
      type: 'array',
      description:
        'The full explanation shown on the Contact page. Use a numbered list for the steps. Text in [square brackets] is a suggestion: edit it or delete it.',
      of: [
        defineArrayMember({
          type: 'block',
          styles: [{title: 'Normal', value: 'normal'}],
          lists: [
            {title: 'Numbered', value: 'number'},
            {title: 'Bulleted', value: 'bullet'},
          ],
          marks: {
            decorators: [
              {title: 'Bold', value: 'strong'},
              {title: 'Italic', value: 'em'},
            ],
            annotations: [
              {
                name: 'link',
                type: 'object',
                title: 'Link',
                fields: [
                  defineField({
                    name: 'href',
                    type: 'url',
                    title: 'URL',
                    validation: (Rule) => Rule.uri({scheme: ['http', 'https', 'mailto', 'tel']}),
                  }),
                ],
              },
            ],
          },
        }),
      ],
    }),
  ],
  preview: {
    prepare: () => ({title: 'Ordering & Payment'}),
  },
})
