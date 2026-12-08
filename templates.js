// Ready-made rubric templates for Rubric Builder.
// Each template has an id, a name shown in the Templates list, and a rubric
// in the same shape the app saves: title, levels and criteria.
// The Project work template below was written by Rica in plain, friendly
// teacher words. New templates start as a starter draft until Rica writes
// the real text for them.
window.RUBRIC_TEMPLATES = [
  {
    id: 'project-work',
    name: 'Project work',
    rubric: {
      version: 1,
      title: 'Project Work Rubric',
      subject: '',
      className: '',
      teacher: '',
      levels: [
        { name: 'Excellent', points: '4' },
        { name: 'Good', points: '3' },
        { name: 'Fair', points: '2' },
        { name: 'Needs Improvement', points: '1' }
      ],
      criteria: [
        {
          name: 'Research and Planning',
          cells: [
            'Researched the topic well from more than one source, and made a clear plan that lists every step before starting.',
            'Researched the topic and made a plan that covers the main steps.',
            'Did some research and made a simple plan, but some steps are missing.',
            'Did little research and started with no clear plan.'
          ]
        },
        {
          name: 'Content and Understanding',
          cells: [
            'Shows a deep and correct understanding of the topic, and uses facts and examples to explain ideas clearly.',
            'Shows a good understanding of the topic. Most ideas are correct.',
            'Shows a basic understanding of the topic. Some ideas are missing or unclear.',
            'Shows little understanding of the topic. Ideas are missing or incorrect.'
          ]
        },
        {
          name: 'Making the Project',
          cells: [
            'The project is complete and careful, with all parts finished and working well.',
            'The project is mostly complete and careful, with only a few small mistakes.',
            'The project is partly complete. Several mistakes or missing parts make it hard to follow.',
            'The project is incomplete or rushed, with many mistakes and missing parts.'
          ]
        },
        {
          name: 'Presentation',
          cells: [
            'Presented the project clearly and confidently, spoke so everyone could hear, and answered questions well.',
            'Presented the project clearly, and answered most questions.',
            'Presented the project, but parts were unclear or hard to follow.',
            'The presentation was hard to follow, and questions were not answered.'
          ]
        },
        {
          name: 'Teamwork',
          cells: [
            'Worked well with the team, shared the work fairly, and helped others when they needed it.',
            'Worked well with the team most of the time, and did a fair share of the work.',
            'Sometimes worked with the team, but needed reminders to share the work.',
            'Rarely worked with the team, and did not share the work fairly.'
          ]
        }
      ]
    }
  }
];
