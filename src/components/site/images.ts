/**
 * All imagery for the Achyu site.
 *
 * Photos are from Unsplash (free licence, https://unsplash.com/license).
 * To use your own: drop files into /public (e.g. /public/photos/tiger.jpg)
 * and replace the value with "/photos/tiger.jpg".
 */
const u = (id: string, w = 1600) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export const IMAGES = {
  // Group hero slideshow
  heroSlides: {
    safari: u("1771922366364-ac57a091dc34", 2200), // tiger walking towards a safari jeep
    stays: u("1695124571367-bfa0878685c5", 2200), // resort pool among green trees
    events: u("1587271407850-8d438ca9fdf2", 2200), // wedding ritual under a floral canopy
    shoots: u("1630526720753-aa4e71acf67d", 2200), // couple in traditional wedding attire
  },

  ranthambore: {
    chapter: u("1788847099375-b67141fb00d0", 2200), // lake and forest seen through a fort wall
    safari: u("1615824996195-f780bba7cfab"), // tiger resting on a log
    hotels: u("1676193360826-efb5a8dfbb8c"), // heritage hotel room
    vehicles: u("1554380726-5bd6b17b42e5"), // safari vehicles on a forest track
    photography: u("1655980868066-027183c6f464"), // tiger in a tree
    wedding: u("1630526720753-aa4e71acf67d"), // couple in traditional attire
    fort: u("1788847099240-0870b07e90ad"), // red stone gateway
    tigerRoad: u("1690792422227-95d9afa03027"), // tiger crossing a forest road
  },

  events: {
    chapter: u("1772127822562-a898d9f5733c", 2200), // outdoor ceremony set-up
    craft: {
      weddings: u("1587271636175-90d58cdad458"), // couple under a floral canopy
      birthdays: u("1741969494307-55394e3e4071"), // birthday with balloons
      parties: u("1772127822514-682aeffcc0d3"), // outdoor reception tables
      corporate: u("1708606811579-23b18fc48007"), // decorated stage with chandelier
    },
    process: "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/c152f18ff254.jpg",
    gallery: [
      { src: u("1610173827043-9db50e0d8ef9", 1200), caption: "The bride" },
      { src: u("1621801306185-8c0ccf9c8eb8", 1200), caption: "Mehendi" },
      { src: u("1729237261091-bae8eba0c60c", 1200), caption: "Candlelit evening" },
      { src: u("1589463349208-95817c91f971", 1200), caption: "Marigold & colour" },
      { src: u("1735052712489-f45220126a0c", 1200), caption: "The walk" },
      { src: u("1745573673416-66e829644ae9", 1200), caption: "Stage, set" },
    ],
  },
} as const;
