import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildDeckSlides,
  createDefaultState,
  filterMediaItems,
  parseImportedState,
  parseMediaUrl,
  sanitizeExternalUrl,
  validateInquiry,
  validateMediaDraft,
} from './studioLogic';
import { INITIAL_LINKS, INITIAL_MEDIA, STUDIO_PHOTOS } from '../data/seedData';

test('parseMediaUrl converts YouTube watch, shortlink, and Shorts URLs into safe embeds', () => {
  const watch = parseMediaUrl('https://www.youtube.com/watch?v=dQw4w9WgXcQ');
  assert.equal(watch.valid, true);
  assert.equal(watch.platform, 'youtube');
  assert.equal(watch.embedUrl, 'https://www.youtube.com/embed/dQw4w9WgXcQ?rel=0');
  assert.equal(watch.aspect, '16:9');

  const shortLink = parseMediaUrl('https://youtu.be/dQw4w9WgXcQ?t=12');
  assert.equal(shortLink.valid, true);
  assert.equal(shortLink.embedUrl, 'https://www.youtube.com/embed/dQw4w9WgXcQ?rel=0');

  const shorts = parseMediaUrl('https://youtube.com/shorts/dQw4w9WgXcQ');
  assert.equal(shorts.valid, true);
  assert.equal(shorts.platform, 'youtube-short');
  assert.equal(shorts.aspect, '9:16');
});

test('parseMediaUrl converts Spotify track and playlist URLs into compact embeds', () => {
  const track = parseMediaUrl('https://open.spotify.com/track/4cOdK2wGLETKBW3PvgPWqT?si=abc');
  assert.equal(track.valid, true);
  assert.equal(track.platform, 'spotify');
  assert.equal(track.aspect, 'compact');
  assert.equal(
    track.embedUrl,
    'https://open.spotify.com/embed/track/4cOdK2wGLETKBW3PvgPWqT?utm_source=generator&theme=0',
  );

  const intl = parseMediaUrl('https://open.spotify.com/intl-en/album/12345ABCDE');
  assert.equal(intl.embedUrl, 'https://open.spotify.com/embed/album/12345ABCDE?utm_source=generator&theme=0');
});

test('parseMediaUrl handles Facebook reels, direct MP4s, and rejects unsafe schemes', () => {
  const fb = parseMediaUrl('https://www.facebook.com/reel/1234567890');
  assert.equal(fb.valid, true);
  assert.equal(fb.platform, 'facebook');
  assert.equal(fb.aspect, '9:16');
  assert.ok(fb.embedUrl?.includes('facebook.com/plugins/video.php'));

  const mp4 = parseMediaUrl('https://cdn.example.com/reel.mp4');
  assert.equal(mp4.valid, true);
  assert.equal(mp4.platform, 'direct-video');

  const unsafe = parseMediaUrl('javascript:alert(1)');
  assert.equal(unsafe.valid, false);
  assert.equal(sanitizeExternalUrl('javascript:alert(1)'), null);
});

test('filterMediaItems returns expected subsets', () => {
  assert.equal(filterMediaItems(INITIAL_MEDIA, 'all').length, INITIAL_MEDIA.length);
  const shorts = filterMediaItems(INITIAL_MEDIA, 'short-video');
  assert.ok(shorts.length > 0);
  assert.ok(shorts.every((item) => item.category === 'short-video'));
});

test('validateMediaDraft and validateInquiry reject invalid input and accept valid input', () => {
  const badDraft = validateMediaDraft({
    title: '',
    category: 'youtube',
    url: 'not-a-url',
    formatLabel: '',
    summary: '',
    duration: '',
    coverImage: STUDIO_PHOTOS.heroEnergy,
  });
  assert.equal(badDraft.valid, false);
  assert.ok(badDraft.errors.title);
  assert.ok(badDraft.errors.url);

  const goodDraft = validateMediaDraft({
    title: 'New Track',
    category: 'youtube',
    url: 'https://youtu.be/dQw4w9WgXcQ',
    formatLabel: 'Official Video',
    summary: 'Fresh drop',
    duration: '03:10',
    coverImage: STUDIO_PHOTOS.heroEnergy,
  });
  assert.equal(goodDraft.valid, true);

  const badInquiry = validateInquiry({
    name: 'A',
    email: 'invalid',
    topic: 'VFX & Animation',
    message: 'hi',
  });
  assert.equal(badInquiry.valid, false);
  assert.ok(badInquiry.errors.name);
  assert.ok(badInquiry.errors.email);
  assert.ok(badInquiry.errors.message);

  const goodInquiry = validateInquiry({
    name: 'Alex Fan',
    email: 'fan@example.com',
    topic: 'Music Production',
    message: 'Would love to book a vocal session next week.',
  });
  assert.equal(goodInquiry.valid, true);
});

test('parseImportedState validates JSON and preserves fallback defaults', () => {
  assert.equal(parseImportedState('{bad json'), null);

  const defaults = createDefaultState();
  const imported = parseImportedState(
    JSON.stringify({
      theme: 'editorial-ivory',
      media: [INITIAL_MEDIA[0]],
      links: { youtube: 'https://www.youtube.com/@akaalex' },
    }),
  );
  assert.ok(imported);
  assert.equal(imported.theme, 'editorial-ivory');
  assert.equal(imported.media.length, 1);
  assert.equal(imported.links.youtube, 'https://www.youtube.com/@akaalex');
  assert.equal(imported.links.email, defaults.links.email);
});

test('buildDeckSlides generates 8 numbered slides containing the studio crew and email', () => {
  const slides = buildDeckSlides(INITIAL_MEDIA.length, INITIAL_LINKS);
  assert.equal(slides.length, 8);
  assert.equal(slides[0].number, '01');
  assert.ok(slides.some((s) => s.headline.includes('MiyaBrinsh') && s.headline.includes('Jacksion')));
  assert.equal(slides[7].highlights[0].value, 'alexshreesh68@gmail.com');
});
