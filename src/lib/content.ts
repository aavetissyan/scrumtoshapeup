// Content loader utility
// This file imports all content from the /content folder
// Edit the JSON files in /content to update the site's text

import siteContent from '../../content/site.json';
import authorContent from '../../content/author.json';
import introductionContent from '../../content/sections/introduction.json';
import shapeUp101Content from '../../content/sections/shape-up-101.json';
import part1MigrationContent from '../../content/sections/part-1-migration.json';
import part2CommunicationContent from '../../content/sections/part-2-communication.json';
import part3BugsContent from '../../content/sections/part-3-bugs.json';
import part4RetrospectivesContent from '../../content/sections/part-4-retrospectives.json';
import part5PlaybookContent from '../../content/sections/part-5-playbook.json';
import conclusionContent from '../../content/sections/conclusion.json';

// Export site-wide content
export const site = siteContent;

// Export author content
export const author = authorContent;

// Export all sections
export const sections = {
  introduction: introductionContent,
  shapeUp101: shapeUp101Content,
  part1Migration: part1MigrationContent,
  part2Communication: part2CommunicationContent,
  part3Bugs: part3BugsContent,
  part4Retrospectives: part4RetrospectivesContent,
  part5Playbook: part5PlaybookContent,
  conclusion: conclusionContent,
};

// Helper to get all content
export const content = {
  site: siteContent,
  author: authorContent,
  sections,
};

export default content;
