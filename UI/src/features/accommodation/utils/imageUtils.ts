import type { AccommodationImage } from "../types/accommodation.types";

export type ImageVariant = "ORIGINAL" | "OPTIMIZED" | "WEBP" | "THUMBNAIL";

export interface GroupedImage {
	imageId: string;
	variants: Partial<Record<ImageVariant, string>>;
}

/**
 * Group images theo imageId và tổ chức theo variant
 */
export const groupImagesByImageId = (images: AccommodationImage[]): GroupedImage[] => {
	const grouped = new Map<string, Partial<Record<ImageVariant, string>>>();

	images.forEach((img) => {
		if (!grouped.has(img.imageId)) {
			grouped.set(img.imageId, {});
		}
		const variantMap = grouped.get(img.imageId)!;
		variantMap[img.variant as ImageVariant] = img.url;
	});

	return Array.from(grouped.entries()).map(([imageId, variants]) => ({
		imageId,
		variants,
	}));
};

/**
 * Lấy URL tốt nhất cho hero gallery (ưu tiên WEBP > OPTIMIZED > ORIGINAL)
 */
export const getHeroImageUrl = (grouped: GroupedImage): string => {
	return grouped.variants.WEBP || grouped.variants.OPTIMIZED || grouped.variants.ORIGINAL || "https://via.placeholder.com/800x600";
};

/**
 * Lấy URL cho thumbnail (nhỏ, load nhanh)
 */
export const getThumbnailUrl = (grouped: GroupedImage): string => {
	return grouped.variants.THUMBNAIL || grouped.variants.WEBP || grouped.variants.OPTIMIZED || grouped.variants.ORIGINAL || "https://via.placeholder.com/200x150";
};

/**
 * Lấy URL chất lượng cao cho lightbox/fullscreen
 */
export const getFullSizeUrl = (grouped: GroupedImage): string => {
	return grouped.variants.ORIGINAL || grouped.variants.OPTIMIZED || grouped.variants.WEBP || "https://via.placeholder.com/1920x1080";
};
