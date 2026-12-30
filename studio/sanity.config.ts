import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {schemaTypes} from './schemaTypes'

const singletonTypes = new Set(['orderingInfo'])

export default defineConfig({
  name: 'default',
  title: 'Taidesoitinpaja',

  projectId: '2w0afn81',
  dataset: 'production',

  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Content')
          .items([
            S.listItem()
              .title('Ordering & Payment')
              .id('orderingInfo')
              .child(
                S.document()
                  .schemaType('orderingInfo')
                  .documentId('orderingInfo')
                  .title('Ordering & Payment'),
              ),
            S.divider(),
            ...S.documentTypeListItems().filter((item) => !singletonTypes.has(item.getId() ?? '')),
          ]),
    }),
    visionTool(),
  ],

  schema: {
    types: schemaTypes,
    // Single-item documents can't be created from the "New document" menu
    templates: (templates) => templates.filter(({schemaType}) => !singletonTypes.has(schemaType)),
  },

  document: {
    // Single-item documents can't be deleted, duplicated or unpublished by accident
    actions: (input, context) =>
      singletonTypes.has(context.schemaType)
        ? input.filter(({action}) => action && ['publish', 'discardChanges', 'restore'].includes(action))
        : input,
  },
})
