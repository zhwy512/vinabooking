import { Dialog, DialogContent, IconButton, Box, Typography } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { useState } from "react";
import type { GroupedImage } from "../../utils/imageUtils";
import { getFullSizeUrl } from "../../utils/imageUtils";

interface Props {
	open: boolean;
	onClose: () => void;
	images: GroupedImage[];
	propertyName: string;
}

export const ImageGalleryDialog = ({ open, onClose, images, propertyName }: Props) => {
	const [selectedIndex, setSelectedIndex] = useState(0);

	if (images.length === 0) return null;

	return (
		<Dialog
			open={open}
			onClose={onClose}
			maxWidth="lg"
			fullWidth
			PaperProps={{
				sx: {
					bgcolor: "#000",
					maxHeight: "90vh",
				},
			}}
		>
			<IconButton
				onClick={onClose}
				sx={{
					position: "absolute",
					right: 8,
					top: 8,
					color: "white",
					bgcolor: "rgba(0,0,0,0.5)",
					zIndex: 1,
					"&:hover": { bgcolor: "rgba(0,0,0,0.7)" },
				}}
			>
				<CloseIcon />
			</IconButton>

			<DialogContent sx={{ p: 0, bgcolor: "#000" }}>
				<Box sx={{ position: "relative" }}>
					{/* Main image */}
					<Box
						sx={{
							display: "flex",
							justifyContent: "center",
							alignItems: "center",
							minHeight: 400,
							maxHeight: "70vh",
						}}
					>
						<img
							src={getFullSizeUrl(images[selectedIndex])}
							alt={`${propertyName} - Photo ${selectedIndex + 1}`}
							style={{
								maxWidth: "100%",
								maxHeight: "70vh",
								objectFit: "contain",
							}}
						/>
					</Box>

					{/* Image counter */}
					<Typography
						variant="body2"
						sx={{
							position: "absolute",
							bottom: 16,
							left: 16,
							color: "white",
							bgcolor: "rgba(0,0,0,0.6)",
							px: 2,
							py: 0.5,
							borderRadius: 1,
						}}
					>
						{selectedIndex + 1} / {images.length}
					</Typography>
				</Box>

				{/* Thumbnail strip */}
				<Box
					sx={{
						display: "flex",
						gap: 1,
						p: 2,
						overflowX: "auto",
						bgcolor: "#1a1a1a",
						"&::-webkit-scrollbar": {
							height: 8,
						},
						"&::-webkit-scrollbar-thumb": {
							bgcolor: "#555",
							borderRadius: 4,
						},
					}}
				>
					{images.map((img, idx) => (
						<Box
							key={img.imageId}
							onClick={() => setSelectedIndex(idx)}
							sx={{
								minWidth: 100,
								height: 70,
								cursor: "pointer",
								border: selectedIndex === idx ? "2px solid white" : "2px solid transparent",
								borderRadius: 1,
								overflow: "hidden",
								opacity: selectedIndex === idx ? 1 : 0.6,
								transition: "all 0.2s",
								"&:hover": { opacity: 1 },
							}}
						>
							<img
								src={getFullSizeUrl(img)}
								alt={`Thumbnail ${idx + 1}`}
								style={{
									width: "100%",
									height: "100%",
									objectFit: "cover",
								}}
							/>
						</Box>
					))}
				</Box>
			</DialogContent>
		</Dialog>
	);
};
