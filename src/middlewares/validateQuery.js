export default function validateQuery(req, res, next) {
  const { limit, requireWiki } = req.query;

  if (limit && (!Number.isInteger(Number(limit)) || Number(limit) <= 0)) {
    return res.status(400).json({ error: 'Invalid "limit" parameter' });
  }

  if (requireWiki && !["true", "false"].includes(requireWiki.toLowerCase())) {
    return res.status(400).json({ error: 'Invalid "requireWiki" parameter' });
  }
  // Example addition in your validation logic
  if (req.query.page && isNaN(req.query.page)) {
    return res.status(400).json({ error: "Invalid 'page' value" });
  }
  next();
}
