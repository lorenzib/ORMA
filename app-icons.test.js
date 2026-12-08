// The iPhone and Android apps show the ORMA paw, drawn by
// scripts/build-app-icons.py from one clean source (the paw cut-out on the
// flat logo green), not Capacitor's stock logo.
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const zlib = require('zlib');

const file = (p) => path.join(__dirname, p);
const read = (p) => fs.readFileSync(file(p), 'utf8');
const sha = (p) => crypto.createHash('sha1').update(fs.readFileSync(file(p))).digest('hex');

// Width, height and colour type from a PNG header (type 2 = RGB, no alpha).
function png(p) {
  const b = fs.readFileSync(file(p));
  return { width: b.readUInt32BE(16), height: b.readUInt32BE(20), colourType: b[25] };
}

// The top-left pixel of a PNG, as [r, g, b] or [r, g, b, a]. Every PNG row
// filter leaves the first pixel of the first row as stored, so it needs no
// unfiltering.
function cornerPixel(p) {
  const b = fs.readFileSync(file(p));
  const idat = [];
  for (let at = 8; at < b.length;) {
    const len = b.readUInt32BE(at);
    if (b.toString('ascii', at + 4, at + 8) === 'IDAT') idat.push(b.subarray(at + 8, at + 8 + len));
    at += 12 + len;
  }
  const raw = zlib.inflateSync(Buffer.concat(idat));
  const channels = { 2: 3, 6: 4 }[b[25]];
  return [...raw.subarray(1, 1 + channels)];
}

const GREEN = [52, 74, 59];
// The square glows a little, so a corner is the logo green shaded lighter or darker.
const nearGreen = px => px.slice(0, 3).every((v, i) => Math.abs(v - GREEN[i]) <= 24) && px[1] > px[0] && px[1] > px[2];

// Capacitor 8's template images, as they were before ORMA's.
const CAPACITOR_IOS_ICON = 'a7b7b6229e6b73866ff6de90569182789e9ab743';

describe('app icons', () => {
  test('the iPhone icon is a 1024 square with no transparency, as the App Store requires', () => {
    const icon = png('ios/App/App/Assets.xcassets/AppIcon.appiconset/AppIcon-512@2x.png');
    expect(icon).toEqual({ width: 1024, height: 1024, colourType: 2 });
    expect(sha('ios/App/App/Assets.xcassets/AppIcon.appiconset/AppIcon-512@2x.png')).not.toBe(CAPACITOR_IOS_ICON);
  });

  test('the Android icon and launch screen sit on the logo green', () => {
    expect(read('android/app/src/main/res/values/ic_launcher_background.xml'))
      .toContain('<color name="ic_launcher_background">#344A3B</color>');
    expect(read('android/app/src/main/res/values/styles.xml'))
      .toContain('<item name="windowSplashScreenBackground">@color/ic_launcher_background</item>');
  });

  test('every Android density has its icons, sized for that density', () => {
    const densities = { mdpi: 1, hdpi: 1.5, xhdpi: 2, xxhdpi: 3, xxxhdpi: 4 };
    for (const [density, k] of Object.entries(densities)) {
      const dir = `android/app/src/main/res/mipmap-${density}/`;
      expect(png(dir + 'ic_launcher.png').width).toBe(48 * k);
      expect(png(dir + 'ic_launcher_round.png').width).toBe(48 * k);
      expect(png(dir + 'ic_launcher_foreground.png').width).toBe(108 * k);
    }
  });

  test('the iPhone icon is full-bleed green to its corners, with no white or clear margin', () => {
    expect(nearGreen(cornerPixel('ios/App/App/Assets.xcassets/AppIcon.appiconset/AppIcon-512@2x.png'))).toBe(true);
    expect(nearGreen(cornerPixel('images/brand/orma-icon-square-2048.png'))).toBe(true);
  });

  test('the Android adaptive icon is a clear paw over the green, with a themed-icon layer', () => {
    for (const name of ['ic_launcher.xml', 'ic_launcher_round.xml']) {
      const xml = read('android/app/src/main/res/mipmap-anydpi-v26/' + name);
      expect(xml).toContain('<background android:drawable="@color/ic_launcher_background"/>');
      expect(xml).toContain('<foreground android:drawable="@mipmap/ic_launcher_foreground"/>');
      expect(xml).toContain('<monochrome android:drawable="@mipmap/ic_launcher_monochrome"/>');
    }
    const densities = { mdpi: 1, hdpi: 1.5, xhdpi: 2, xxhdpi: 3, xxxhdpi: 4 };
    for (const [density, k] of Object.entries(densities)) {
      const dir = `android/app/src/main/res/mipmap-${density}/`;
      expect(png(dir + 'ic_launcher_foreground.png').colourType).toBe(6);
      expect(cornerPixel(dir + 'ic_launcher_foreground.png')[3]).toBe(0);
      expect(png(dir + 'ic_launcher_monochrome.png').width).toBe(108 * k);
    }
  });

  test('the web icons have no white corners: an opaque Safari icon and maskable install icons', () => {
    expect(png('apple-touch-icon.png')).toEqual({ width: 180, height: 180, colourType: 2 });
    expect(nearGreen(cornerPixel('apple-touch-icon.png'))).toBe(true);
    for (const size of [192, 512]) {
      expect(cornerPixel(`icon-${size}.png`)[3]).toBe(0);
      expect(png(`icon-maskable-${size}.png`)).toEqual({ width: size, height: size, colourType: 2 });
      expect(nearGreen(cornerPixel(`icon-maskable-${size}.png`))).toBe(true);
    }
    const manifest = JSON.parse(read('manifest.json'));
    expect(manifest.icons.filter(i => i.purpose === 'maskable').map(i => i.src))
      .toEqual(['icon-maskable-192.png', 'icon-maskable-512.png']);
  });
});
