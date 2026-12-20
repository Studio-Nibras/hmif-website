import { apiRequest } from "../../../services/api";

export function getPublicNews(
  page = 1,
  limit = 9,
  category = null,
  excludeFeatured = false,
  homepage = false,
) {
  const params = new URLSearchParams({
    page: String(page),
    limit: String(limit),
  });

  if (category) {
    params.set("category", category);
  }

  if (excludeFeatured) {
    params.set("exclude_featured", "1");
  }
  if (homepage) {
    params.set("homepage", "1");
  }

  return apiRequest(`/news?${params.toString()}`);
}

export function getPublicNewsCategories() {
  return apiRequest("/news/categories");
}

export function getFeaturedNews() {
  return apiRequest("/news/featured");
}

export function getPublicNewsBySlug(slug) {
  return apiRequest(`/news/${encodeURIComponent(slug)}`);
}
