// Derives the small files from the supplied originals. Run once: npm run assets
import sharp from 'sharp';
const src = 'assets-source/', out = 'public/media/';
const crop = (left, top) => ({ left, top, width: 618, height: 618 });
await sharp(src + 'M04-Materials.webp').extract(crop(4, 4)).webp({ quality: 88 }).toFile(out + 'M04-Metal.webp');
await sharp(src + 'M04-Materials.webp').extract(crop(632, 632)).webp({ quality: 88 }).toFile(out + 'M04-Glass.webp');
await sharp(out + 'Noctis-Campaign-Wide.webp').resize(1200, 630, { fit: 'cover' }).jpeg({ quality: 84 }).toFile(out + 'og.jpg');
