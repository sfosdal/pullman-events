#!/usr/bin/env node
import './failures.mjs';
import { build } from './build.mjs';

await build({
  feedUrl: 'https://pullman.here.events/events.json',
  archiveUrl: 'https://raw.githubusercontent.com/sfosdal/pullman-events/archive/events-archive.json',
});
