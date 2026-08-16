import { NodeIO } from '@gltf-transform/core';
import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

async function optimizeModel() {
  const inputPath = path.resolve('src/assets/models/sonara-x1.glb');
  const outputPath = path.resolve('src/assets/models/sonara-x1-optimized.glb');

  console.log('Reading input model:', inputPath);
  const origStats = fs.statSync(inputPath);
  console.log(`Original GLB size: ${(origStats.size / (1024 * 1024)).toFixed(2)} MB (${origStats.size} bytes)`);

  const io = new NodeIO();
  const doc = await io.read(inputPath);
  const textures = doc.getRoot().listTextures();

  console.log(`Found ${textures.length} textures. Processing...`);

  for (let i = 0; i < textures.length; i++) {
    const tex = textures[i];
    const rawBuffer = Buffer.from(tex.getImage());
    const meta = await sharp(rawBuffer).metadata();
    const name = tex.getName() || `Texture_${i}`;

    console.log(`\n--- Texture ${i} (${name}) ---`);
    console.log(`  Original: ${meta.width}x${meta.height} ${meta.format} (${(rawBuffer.length / (1024 * 1024)).toFixed(2)} MB)`);

    let optimizedBuffer;
    let targetMime;

    // Slot 0: BaseColor (sRGB image)
    if (i === 0) {
      optimizedBuffer = await sharp(rawBuffer)
        .resize(2048, 2048, { fit: 'cover', kernel: sharp.kernel.lanczos3 })
        .jpeg({ quality: 90, mozjpeg: true })
        .toBuffer();
      targetMime = 'image/jpeg';
    }
    // Slot 1: Metallic-Roughness (linear data - green=roughness, blue=metalness)
    else if (i === 1) {
      optimizedBuffer = await sharp(rawBuffer)
        .resize(2048, 2048, { fit: 'cover', kernel: sharp.kernel.lanczos3 })
        .png({ compressionLevel: 9, effort: 8 })
        .toBuffer();
      targetMime = 'image/png';
    }
    // Slot 2: Emissive (sRGB blue accent)
    else if (i === 2) {
      optimizedBuffer = await sharp(rawBuffer)
        .resize(2048, 2048, { fit: 'cover', kernel: sharp.kernel.lanczos3 })
        .jpeg({ quality: 90, mozjpeg: true })
        .toBuffer();
      targetMime = 'image/jpeg';
    }
    // Slot 3: Normal Map (linear data - normal vectors)
    else if (i === 3) {
      optimizedBuffer = await sharp(rawBuffer)
        .resize(2048, 2048, { fit: 'cover', kernel: sharp.kernel.lanczos3 })
        .png({ compressionLevel: 9, effort: 8 })
        .toBuffer();
      targetMime = 'image/png';
    }

    console.log(`  Optimized: 2048x2048 ${targetMime} (${(optimizedBuffer.length / (1024 * 1024)).toFixed(2)} MB)`);
    console.log(`  Reduction: -${(((rawBuffer.length - optimizedBuffer.length) / rawBuffer.length) * 100).toFixed(1)}%`);

    tex.setImage(optimizedBuffer);
    tex.setMimeType(targetMime);
  }

  console.log('\nWriting optimized GLB to:', outputPath);
  await io.write(outputPath, doc);

  const newStats = fs.statSync(outputPath);
  const newSizeMB = (newStats.size / (1024 * 1024)).toFixed(2);
  const origSizeMB = (origStats.size / (1024 * 1024)).toFixed(2);
  const totalReduction = (((origStats.size - newStats.size) / origStats.size) * 100).toFixed(1);

  console.log('\n=============================================');
  console.log(`Original GLB size:  ${origSizeMB} MB`);
  console.log(`Optimized GLB size: ${newSizeMB} MB`);
  console.log(`Total Reduction:    -${totalReduction}%`);
  console.log('=============================================\n');
}

optimizeModel().catch(err => {
  console.error('Optimization failed:', err);
  process.exit(1);
});

