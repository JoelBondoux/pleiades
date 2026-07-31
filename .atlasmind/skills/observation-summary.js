// AtlasMind custom skill: observation-summary
'use strict';

const catalogue = {
  alcyone: ['Alcyone', 'The brightest anchor in the familiar cluster.', 'Begin here, then soften your focus.'],
  atlas: ['Atlas', 'A close blue-white pair and the project’s namesake.', 'Look just beside it to separate the nearby light.'],
  pleione: ['Pleione', 'A variable companion close to Atlas.', 'Save this one for steadier air or modest binoculars.'],
  maia: ['Maia', 'A clean eastern marker with reflected starlight.', 'Use it to orient the upper half of the cluster.'],
  electra: ['Electra', 'A sharp western point in modest binoculars.', 'Compare its crispness with Merope.'],
  merope: ['Merope', 'A bright point wrapped in a subtle reflection veil.', 'Dark adaptation matters more than magnification.'],
  taygeta: ['Taygeta', 'A useful northern guide.', 'Trace back toward Alcyone to recover the cluster shape.'],
};

exports.skill = {
  id: 'observation-summary',
  name: 'Observation Summary',
  description: 'Create a concise, explicitly non-live Pleiades field note for a named star.',
  parameters: {
    type: 'object',
    required: ['star'],
    properties: {
      star: {
        type: 'string',
        description: 'One of Alcyone, Atlas, Pleione, Maia, Electra, Merope, or Taygeta.',
      },
      mode: {
        type: 'string',
        enum: ['naked-eye', 'binoculars', 'telescope'],
        default: 'naked-eye',
      },
    },
  },
  async execute(params) {
    const key = String(params['star'] ?? '').toLowerCase().trim();
    const record = catalogue[key];
    if (!record) {
      return `Unknown star "${String(params['star'] ?? '')}". Choose Alcyone, Atlas, Pleione, Maia, Electra, Merope, or Taygeta.`;
    }
    const mode = String(params['mode'] ?? 'naked-eye');

    return [
      `## ${record[0]} · ${mode}`,
      '',
      record[1],
      '',
      `Field cue: ${record[2]}`,
      '',
      '_Curated field guidance; not a live sky or weather reading._',
    ].join('\n');
  },
};
