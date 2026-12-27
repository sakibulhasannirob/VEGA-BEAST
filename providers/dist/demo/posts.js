// @vega-provider demo
// @vega-version 1.0.0
/**
 * TEMPLATE ONLY — returns demo data, no scraping.
 * Put your real provider code here: fetch your own/licensed source with
 * providerContext.axios / cheerio and return Post[] items:
 *   {title, link, image, type: 'movie' | 'series', year, rating}
 */
const demoPosts = [
  {
    title: 'Demo Movie (template)',
    link: 'demo://movie/1',
    image: '',
    type: 'movie',
    year: 2026,
    description:
      'Sample entry from the VEGA-BEAST demo provider. Replace this module with your real provider code.',
  },
];

exports.getPosts = async ({filter, page, providerContext}) => {
  // TODO: replace demo data with a real request, e.g.
  // const {data} = await providerContext.axios.get('https://your-source.example/' + filter);
  return page > 1 ? [] : demoPosts;
};

exports.getSearchPosts = async ({searchQuery, page, providerContext}) => {
  if (page > 1 || !searchQuery) return [];
  const query = String(searchQuery).toLowerCase();
  return demoPosts.filter(post => post.title.toLowerCase().includes(query));
};
