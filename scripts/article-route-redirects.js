export function articleRouteRedirects(articles) {
  const paths = new Set(articles.map(({ href }) => href.replace(/\/$/, "")));

  function install(server) {
    server.middlewares.use((req, res, next) => {
      if (req.method !== "GET" && req.method !== "HEAD") return next();
      const url = req.url || "/";
      const pathname = url.split("?", 1)[0];
      if (!paths.has(pathname)) return next();
      res.statusCode = 308;
      res.setHeader("Location", `${pathname}/${url.slice(pathname.length)}`);
      res.end();
    });
  }

  return {
    name: "article-route-redirects",
    configureServer: install,
    configurePreviewServer: install,
  };
}
