import type { APIRoute } from 'astro';
import { homeFaqs } from '../data/homeFaq';
import { FEATURES_ENABLED } from '../lib/featuresFlag.js';
import { getPosts } from '../lib/posts';
import { SITE } from '../site';

const origin = 'https://www.sculptcues.com';

export const GET: APIRoute = async () => {
  const posts = await getPosts();
  const pages = [
    `- [Home](${origin}/)`,
    ...(FEATURES_ENABLED ? [`- [Featured Flows](${origin}/features/)`] : []),
    `- [Blog](${origin}/blog/)`,
    ...posts.map((post) => `- [${post.data.title}](${origin}/blog/${post.id}/)`),
    `- [Cue Coach](${origin}/cue-coach/)`,
    `- [Barre class planner](${origin}/barre-class-planner/)`,
    `- [Mat Pilates sequence builder](${origin}/mat-pilates-sequence-builder/)`,
    `- [Sample Flows](${origin}/sample-flows/)`,
    `- [About](${origin}/about/)`,
    `- [Support](${origin}/support/)`,
    `- [Subscribe](${origin}/subscribe/)`,
    `- [Privacy](${origin}/privacy/)`,
    `- [Terms](${origin}/terms/)`,
  ];
  const body = [
    '# Sculpt Cues',
    '',
    '> Sculpt Cues is an iPhone and Apple Watch class planner for sculpt, barre and mat Pilates instructors. Plan a class as a Flow made of Segments, check the load with an intensity chart, and cue on the beat with Cue Coach.',
    '',
    'Sculpt Cues is for instructors planning and teaching group classes. It is not a workout app for students.',
    '',
    '## Key facts',
    `- Platforms: iPhone (iOS 17 or later) and Apple Watch (watchOS 10 or later). App Store: ${SITE.appStoreUrl}`,
    '- Who it is for: sculpt, barre and mat Pilates instructors.',
    '- Movements: 280+ built-in sculpt, barre and Pilates movements, plus movements you add yourself. Each built-in Movement has a posed figurine. View in 3D lets you turn the figurine to check the shape from every side. Movements sit inside Segments. Segments build a Flow.',
    '- Flows: one segment is about one song. Organise Flows in folders, add notes, duplicate, rearrange, and share a Flow with another teacher as a .sculptflow file.',
    '- Apple Watch: support is live. From a Flow, the watch shows the current segment, the movements in it, a timer, notes and what comes next. Icons mode teaches one Movement at a time with a big figurine. Swipe or turn the Digital Crown to move on.',
    '- Intensity chart: scores core, glutes, legs, arms, shoulders, back and chest, with an overwork caution and counter-movement suggestions.',
    '- Cue Coach: detects the BPM of any song playing aloud and pulses cues at half, single or double time. Cue words are Up–Down, In–Out, Left–Right, or a pair the teacher sets. Version 1.3 finds a new song’s beat faster and holds steadier through breakdowns. Audio is not recorded, saved or uploaded.',
    '- Song ID: identify a song with Shazam. Cue Coach listens to a song playing nearby and shows the song and its BPM. Listen on Apple Music opens the song in Apple Music. Find on Spotify finds it on Spotify. It does not stream music, control playback or link a music account. Useful when a teacher takes someone else’s class or hears a song while out.',
    '- Version 1.3.1 adds song ID in Cue Coach. Version 1.3.0 added posed figurines, View in 3D, Watch Icons mode and custom cue words. Pictures update automatically, and the app says when a new version is out. In the Library, pressing and holding a Movement no longer makes the card jump.',
    '- Homepage figures: 280+ built-in movements, 175 countries supported, iPhone and Apple Watch (Android and iPad coming soon). $0 is the free download. The annual plan includes a 7-day free trial. There is no lasting free tier.',
    '- Pricing (USD, as shown on the site): $7.99 per month, $39.99 per year with a 7-day free trial, $79.99 lifetime. Actual prices may vary by country and are set in local currency by the App Store. Every plan includes the full app.',
    `- Contact: ${SITE.email}`,
    `- Instagram: ${SITE.instagram}`,
    '',
    '## Questions instructors ask',
    ...homeFaqs.flatMap((faq) => [`- ${faq.q}`, `  ${faq.a}`]),
    '',
    '## Pages',
    ...pages,
    '',
    '## Optional',
    `- [Full summary](${origin}/llms-full.txt)`,
    '',
  ].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
