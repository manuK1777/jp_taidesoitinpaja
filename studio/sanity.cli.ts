import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: '2w0afn81',
    dataset: 'production'
  },
  studioHost: 'taidesoitinpaja',
  deployment: {
    /**
     * Enable auto-updates for studios.
     * Learn more at https://www.sanity.io/docs/studio/latest-version-of-sanity#k47faf43faf56
     */
    appId: 'meidjbkt04g0qwnsam8si03y',
    autoUpdates: true,
  },
})
