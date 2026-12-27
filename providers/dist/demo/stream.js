// @vega-provider demo
// @vega-version 1.0.0
/**
 * TEMPLATE ONLY — returns no streams.
 * Real code: given a `link` from meta/episodes, resolve playable streams
 * from your own/licensed source and return Stream[]:
 *   {server, link, type: 'm3u8' | 'mp4', quality, headers, subtitles}
 */
exports.getStream = async ({link, type, providerContext}) => {
  // TODO: resolve real stream URLs here.
  return [];
};
