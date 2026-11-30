import adapter from '@sveltejs/adapter-static';

export default {
  kit: {
  adapter: adapter({ pages: 'build', assets: 'build', fallback: undefined, strict: true }),
  paths: { base: process.env.BASE_PATH || '' },
  prerender: { handleHttpError: 'ignore' }
  }
};
