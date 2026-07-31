// AtlasMind custom skill: demo-readiness
'use strict';

exports.skill = {
  id: 'demo-readiness',
  name: 'Demo Readiness',
  description: 'Summarise roadmap completion and open risk evidence for an AtlasMind panel recording.',
  parameters: {
    type: 'object',
    properties: {
      gate: {
        type: 'string',
        description: 'Roadmap gate to inspect, such as mvp, beta, or v1.',
        default: 'mvp',
      },
    },
  },
  async execute(params, context) {
    if (!context.workspaceRootPath) {
      return 'No workspace is open.';
    }

    const gate = String(params['gate'] ?? 'mvp')
      .toLowerCase()
      .replace(/[^a-z0-9-]/g, '');
    const root = context.workspaceRootPath;
    const roadmap = await context.readFile(`${root}/project_memory/roadmap/improvement-plan.md`);
    const risks = JSON.parse(
      await context.readFile(`${root}/project_memory/operations/risk-oversight.json`),
    );
    const security = JSON.parse(
      await context.readFile(`${root}/project_memory/operations/security-review.json`),
    );

    const itemPattern = /^- \[([ xX])\] (.+)$/gm;
    const items = [...roadmap.matchAll(itemPattern)]
      .map((match) => ({ done: match[1].toLowerCase() === 'x', text: match[2] }))
      .filter((item) => item.text.includes(`#${gate}`));
    const complete = items.filter((item) => item.done).length;
    const openRisks = risks.findings.filter((finding) => finding.status === 'open');
    const openSecurity = security.findings.filter((finding) => finding.status === 'open');
    const blockers = [
      ...openRisks.filter((finding) => finding.impact === 'high'),
      ...openSecurity.filter((finding) => ['critical', 'high'].includes(finding.severity)),
    ];

    return [
      `# ${gate.toUpperCase()} demo readiness`,
      '',
      `- Roadmap: ${complete}/${items.length} complete`,
      `- Open oversight findings: ${openRisks.length}`,
      `- Open security findings: ${openSecurity.length}`,
      `- Release blockers: ${blockers.length}`,
      '',
      '## Remaining gate work',
      ...items.filter((item) => !item.done).map((item) => `- ${item.text.replace(/#[a-z0-9-]+/g, '').trim()}`),
      '',
      blockers.length === 0
        ? 'Signal: no high-severity risk blocker; finish the remaining evidence before promotion.'
        : `Signal: resolve ${blockers.map((finding) => finding.title).join('; ')} before promotion.`,
    ].join('\n');
  },
};
