// AtlasMind custom skill: capture-field-note
'use strict';

exports.skill = {
  id: 'capture-field-note',
  name: 'Capture Field Note',
  description: 'Write a dated, privacy-safe observing note into project memory.',
  parameters: {
    type: 'object',
    required: ['title', 'observation'],
    properties: {
      title: {
        type: 'string',
        description: 'Short title for the field note.',
      },
      observation: {
        type: 'string',
        description: 'Observation text. Do not include precise location or personal contact data.',
      },
      conditions: {
        type: 'string',
        description: 'Optional observer-described conditions, clearly separated from sourced measurements.',
      },
    },
  },
  async execute(params, context) {
    if (!context.workspaceRootPath) {
      return 'No workspace is open.';
    }

    const title = String(params['title'] ?? '').trim().slice(0, 80);
    const observation = String(params['observation'] ?? '').trim().slice(0, 2000);
    const conditions = String(params['conditions'] ?? '').trim().slice(0, 400);
    if (!title || !observation) {
      return 'A non-empty title and observation are required.';
    }

    const stamp = new Date().toISOString();
    const slug = `${stamp.slice(0, 10)}-${title.toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
      .slice(0, 45) || 'observation'}`;
    const target = `${context.workspaceRootPath}/project_memory/ideas/field-note-${slug}.md`;
    const content = [
      `# ${title}`,
      '',
      `Captured: ${stamp}`,
      '',
      '## Observation',
      '',
      observation,
      ...(conditions ? ['', '## Observer-described conditions', '', conditions] : []),
      '',
      '> This note intentionally omits precise location and personal contact data.',
      '',
    ].join('\n');

    await context.writeFile(target, content);
    return `Saved privacy-safe field note to project_memory/ideas/field-note-${slug}.md`;
  },
};
