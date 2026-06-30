import { defineConfig } from 'vocs/config';

export default defineConfig({
  title: 'Docs',
  sidebar: [
    {
      text: 'default',
      link: '/',
    },
    {
      text: 'minimal',
      link: '/minimal',
    },
    {
      text: 'blank',
      link: '/blank',
    },
  ],
});
