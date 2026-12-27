// @vega-provider demo
// @vega-version 1.0.0
/**
 * TEMPLATE ONLY — demo metadata.
 * Real code: given a post `link`, return Info:
 *   {title, image, poster, synopsis, type, linkList: [{title, directLinks: [...]}]}
 * For series, linkList entries carry `episodesLink` instead of directLinks.
 */
exports.getMetaData = async ({link, providerContext}) => {
  return {
    title: 'Demo Movie (template)',
    image: '',
    poster: '',
    synopsis:
      'This is sample metadata from the demo provider template. Replace dist/demo/meta.js with your real provider code.',
    type: 'movie',
    linkList: [
      {
        title: 'Demo',
        directLinks: [
          {title: 'Demo stream', link: link || 'demo://movie/1', type: 'movie'},
        ],
      },
    ],
  };
};

exports.getDetails = async ({link, providerContext}) => {
  return {
    title: 'Demo Movie (template)',
    description: 'Sample details from the demo provider template.',
    year: 2026,
  };
};
