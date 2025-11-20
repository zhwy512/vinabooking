import { useState, useEffect, useMemo } from "react";
import type { AccommodationDetail } from "../types/accommodation.types";
import { groupImagesByImageId } from "../utils/imageUtils";
import type { GroupedImage } from "../utils/imageUtils";

export const useAccommodationDetail = (accommodationId: string | undefined) => {
	const [accommodation, setAccommodation] = useState<AccommodationDetail | null>(null);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);

	useEffect(() => {
		if (!accommodationId) return;

		const fetchData = async () => {
			setLoading(true);
			try {
				const res = await fetch(`http://localhost:3000/accommodations/${accommodationId}`);
				if (!res.ok) throw new Error(`HTTP ${res.status}`);
				const json = await res.json();
				if (json.success) {
					setAccommodation(json.data);
				} else {
					setError(json.error || "Failed to load");
				}
			} catch {
				setError("Could not connect to server");
			} finally {
				setLoading(false);
			}
		};

		fetchData();
	}, [accommodationId]);

	// Group images by imageId - memoized để tránh re-compute không cần thiết
	const groupedImages: GroupedImage[] = useMemo(() => {
		if (!accommodation?.images) return [];
		return groupImagesByImageId(accommodation.images);
	}, [accommodation?.images]);

	return {
		accommodation,
		loading,
		error,
		groupedImages, // Trả về groupedImages thay vì displayImages
	};
};
