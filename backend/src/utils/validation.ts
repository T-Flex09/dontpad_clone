export function isValidSlug(slug: string): boolean {
	return slug.length >= 1 && slug.length <= 50 && /^[a-zA-Z0-9_-]+$/.test(slug);
}
