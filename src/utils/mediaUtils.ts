// Media ID to filename mapping
// This maps database media IDs to actual filenames in the public/media folder
export const mediaIdToFilename: { [key: string]: string } = {
  // Background images
  '68d6aba533bef04c6a19cb90': 'ce9a88f04d7433f8a57aae9e2a463c8ec13138a7 (3)-2.png',
  
  // Hero images
  '68d5a06dcf23b1c2e809c59c': 'image_12-removebg-preview 1.png',
  
  // Logo images
  '68d59f9ccf23b1c2e809c510': 'samarthx logo (2)-3.png',
  '68d59fb2cf23b1c2e809c52a': 'goa-logo-1.png',
  '68d59fc4cf23b1c2e809c542': 'Emblem_of_Goa 1 (2).png',
  
  // Key stats icons
  '68d6df368b2f58d4d0452c74': 'graduation-cap.svg',
  '68d6df518b2f58d4d0452c9c': 'calendar-star (1).svg',
  '68d6df648b2f58d4d0452cbf': 'Group 1 (1).svg',
  '68d6df9b8b2f58d4d0452ced': 'Group 4 (1).svg',
  
  // Learn more images
  '68df64fb19e96e4d3aafeef3': 'Frame 4599.png',
  
  // Footer logos
  '68e1729d67c556d1785b4747': 'goa-logo.png',
  '68e176d967c556d1785b4a9f': 'samarthx logo (2).png',
  
  // Contact form logos
  '68e0a4ac0601f7374332569a': 'goa-logo-1.png',
  '68e0a4c30601f737433256b4': 'samarthx logo (2)-3.png',
  
  // Event images
  '68e00fc2207e5943ee62b861': 'Frame 4599.png',
  '68e016d9207e5943ee62bb13': 'Frame 4599.png',
  '68e01619207e5943ee62ba0e': 'Frame 4599.png',
  '68e017e1207e5943ee62bc24': 'Frame 4599.png',
}

// Utility function to get image source from media ID or object
export const getImageSrc = (image: any): string => {
  if (typeof image === 'string') {
    // If it's a string ID, resolve it to filename
    const filename = mediaIdToFilename[image]
    return filename ? `/media/${filename}` : `/media/${image}`
  }
  
  // If it's a media object, use url or filename
  return image?.url || `/media/${image?.filename}` || ''
}
