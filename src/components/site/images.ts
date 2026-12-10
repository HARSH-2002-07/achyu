/**
 * Imagery for The Achyu Event Planner.
 * All URLs are OSS-hosted and verified reachable (HTTP 200).
 */
export const IMAGES = {
  // Hero — elegant wedding reception tablescape, clearly an event scene
  hero: "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/9d89f59b117f.jpg",

  craft: {
    weddings:
      "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/dd2e77701baa.jpg",
    // outdoor garden wedding ceremony with floral arch
    birthdays:
      "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/aa084992761c.jpg",
    // warm birthday celebration with cake and decorations
    parties:
      "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/74d614849bc2.jpg",
    // elegant dinner party table with linen and candlelight
    corporate:
      "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/c48b392c6958.jpg",
    // corporate gathering, warm tones
  },

  // "How we work" — planner's flat-lay: notebook, stationery, florals
  process:
    "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/c152f18ff254.jpg",

  // "From past events" gallery
  gallery: [
    {
      src: "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/29bb0bbe14cb.jpg",
      caption: "Garden wedding",
    },
    {
      src: "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/6056d7e78bed.jpg",
      caption: "Birthday dinner",
    },
    {
      src: "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/fafa63af17d1.jpg",
      caption: "Candlelit party",
    },
    {
      src: "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/1a01251009b5.jpg",
      caption: "Outdoor ceremony",
    },
    {
      src: "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/a1c977467934.jpg",
      caption: "Milestone night",
    },
    {
      src: "https://z-cdn.chatglm.cn/image-search-mcp/images-ppt/df8c8720df5b.jpg",
      caption: "Long table, set",
    },
  ],
} as const;
