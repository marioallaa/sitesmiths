// Redirects the bare goldenhands.uk (any path, http or https) to the website on www.goldenhands.uk.
const TARGET = "https://www.goldenhands.uk";

export default {
  fetch(request) {
    const url = new URL(request.url);
    return new Response(null, {
      status: 301,
      headers: {
        Location: `${TARGET}${url.pathname}${url.search}`,
        // Limit how long browsers cache the redirect, so it can be changed later.
        "Cache-Control": "public, max-age=3600",
      },
    });
  },
};
