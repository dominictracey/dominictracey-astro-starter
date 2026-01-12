export type GalleryCollection = {
  title: string;
  folder: string;
  description?: string;
};

// Update folder names to match Cloudinary folders (or tags if using the `image/list/<tag>.json` endpoint).
export const galleryCollections: GalleryCollection[] = [
  { title: 'Climbing', folder: 'climbing', description: 'Rockclimbing' },
  { title: 'Family', folder: 'family', description: 'My people.' },
  { title: 'Tango', folder: 'tango', description: 'Dancing' },
];
