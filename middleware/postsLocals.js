const posts = [];  // Keskitetty posts-taulukko

export function postsLocalsMiddleware(req, res, next) {
  res.locals.posts = posts;
  next();
}