import {defineType, defineField, defineArrayMember} from 'sanity'

export default defineType({
  name: 'orderingInfo',
  title: 'Ordering & Payment',
  type: 'document',
  description:
    'How buyers pay and how shipping works. Shown on the Contact page and under the inquiry button on every instrument.',
  fields: [
    defineField({
      name: 'shortNote',
      title: 'Line under the inquiry button (Instrument detail page)',
      type: 'string',
      description:
        'One short sentence under the "Inquire about this instrument" button, e.g. "Pay by PayPal, Wise, MobilePay or bank transfer. Shipping is calculated for your location." A "Payment & shipping details" link is added automatically.',
      validation: (Rule) => Rule.max(160).warning('Keep it short: about 160 characters or fewer.'),
    }),
    defineField({
      name: 'body',
      title: 'Payment & shipping (Contact page)',
      type: 'array',
      description:
        'A short note shown on the Contact page under your address, phone and email. Two or three sentences work best.',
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
