// Ready-made rubric templates for Rubric Builder.
// Each template has an id, a name shown in the Templates list, and a rubric
// in the same shape the app saves: title, levels and criteria.
// All seven templates below — Project work, Presentation, Essay / writing,
// Group work, Lab / practical work, Reading comprehension and Math problem
// solving — were written by Rica in plain, friendly teacher words.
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
  },
  {
    id: 'presentation',
    name: 'Presentation',
    rubric: {
      version: 1,
      title: 'Presentation Rubric',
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
          name: 'Content and Knowledge',
          cells: [
            'Knows the topic really well and shares correct facts and examples that make the ideas clear.',
            'Knows the topic well and shares mostly correct facts and examples.',
            'Knows some of the topic, but some facts are missing or wrong.',
            'Shows little knowledge of the topic, and most facts are missing or wrong.'
          ]
        },
        {
          name: 'Organisation',
          cells: [
            'Has a clear beginning, middle and end, and the talk is easy to follow from start to finish.',
            'Has a mostly clear order, and the talk is easy to follow most of the time.',
            'The order is unclear in places, and parts of the talk are hard to follow.',
            'Has no clear order, and the talk is hard to follow.'
          ]
        },
        {
          name: 'Speaking and Delivery',
          cells: [
            'Speaks clearly and loudly enough for everyone to hear, at a good pace, and looks at the audience.',
            'Speaks clearly most of the time, at a steady pace, and looks at the audience.',
            'Sometimes hard to hear, too fast or too slow, and reads from notes a lot.',
            'Hard to hear or understand, and reads everything from notes without looking at the audience.'
          ]
        },
        {
          name: 'Visual Aids',
          cells: [
            'Slides or poster are clear, neat and well made, and help explain the talk.',
            'Slides or poster are mostly clear and neat, and help the talk.',
            'Slides or poster are messy or hard to read in places, and only help the talk a little.',
            'Slides or poster are missing, messy or hard to read, and do not help the talk.'
          ]
        },
        {
          name: 'Answering Questions',
          cells: [
            'Listens carefully to each question and answers clearly and correctly.',
            'Listens well and answers most questions clearly.',
            'Answers some questions, but some answers are unclear or incomplete.',
            'Cannot answer questions, or does not listen to them.'
          ]
        }
      ]
    }
  },
  {
    id: 'essay-writing',
    name: 'Essay / writing',
    rubric: {
      version: 1,
      title: 'Essay Writing Rubric',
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
          name: 'Ideas and Content',
          cells: [
            'Has a clear main idea and backs it up with strong, well-chosen details and examples that make the writing interesting to read.',
            'Has a clear main idea with some good details and examples.',
            'Has a main idea, but it is unclear in places and there are only a few details.',
            'Has no clear main idea, and almost no details or examples.'
          ]
        },
        {
          name: 'Organisation and Structure',
          cells: [
            'Has a clear beginning, middle and end, with ideas in a sensible order and paragraphs that flow well.',
            'Has a beginning, middle and end, and the ideas are in a mostly sensible order.',
            'The order is unclear in places, and some parts do not fit together well.',
            'Has no clear order, and the writing is hard to follow.'
          ]
        },
        {
          name: 'Language and Vocabulary',
          cells: [
            'Uses varied, well-chosen words that make the writing lively and interesting to read.',
            'Uses some good words, and the writing reads well most of the time.',
            'Uses simple, everyday words, and the writing is plain in places.',
            'Uses very simple or repeated words, and the writing is hard to read.'
          ]
        },
        {
          name: 'Spelling and Grammar',
          cells: [
            'Almost no spelling or grammar mistakes, so the writing is easy to read all the way through.',
            'Only a few small spelling or grammar mistakes.',
            'Several spelling or grammar mistakes that make some sentences unclear.',
            'Many spelling or grammar mistakes that make the writing hard to understand.'
          ]
        },
        {
          name: 'Presentation and Neatness',
          cells: [
            'Neat and easy to read, with clear paragraphs and tidy handwriting or formatting.',
            'Mostly neat and easy to read.',
            'Messy in places, and some parts are hard to read.',
            'Very messy and hard to read, with no clear paragraphs.'
          ]
        }
      ]
    }
  },
  {
    id: 'group-work',
    name: 'Group work',
    rubric: {
      version: 1,
      title: 'Group Work Rubric',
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
          name: 'Working Together',
          cells: [
            'Everyone in the group joins in, helps each other, and works together so the group finishes as a team.',
            'The group works together well most of the time, and members help each other.',
            'The group sometimes works together, but some members work on their own and need reminders to join in.',
            'The group rarely works together, and members mostly work on their own.'
          ]
        },
        {
          name: 'Sharing the Work Fairly',
          cells: [
            'Everyone does a fair share of the work, and no one is left with nothing to do or too much to do.',
            'Most members do a fair share of the work, with only small differences.',
            'The work is uneven, and one or two members do most of it while others do very little.',
            'The work is not shared at all, and one member does almost everything.'
          ]
        },
        {
          name: 'Listening and Respect',
          cells: [
            'Everyone listens carefully to each other, and every idea is treated with respect, even when the group disagrees.',
            'Members listen to each other most of the time, and ideas are usually treated with respect.',
            'Members sometimes interrupt or ignore each other, and some ideas are not heard.',
            'Members do not listen to each other, and ideas are dismissed or talked over.'
          ]
        },
        {
          name: 'Solving Problems Together',
          cells: [
            'When a problem comes up, the group talks it through calmly and finds a solution together.',
            'The group usually finds a solution together when a problem comes up.',
            'The group struggles to agree on a solution, and problems slow the work down.',
            'The group cannot solve problems together, and arguments stop the work.'
          ]
        },
        {
          name: 'Finishing on Time',
          cells: [
            'The group plans its time well, keeps to the plan, and finishes the work on time.',
            'The group mostly keeps to its plan and finishes nearly on time.',
            'The group rushes at the end, and the work is only just finished in time.',
            'The group does not plan its time, and the work is not finished on time.'
          ]
        }
      ]
    }
  },
  {
    id: 'lab-practical-work',
    name: 'Lab / practical work',
    rubric: {
      version: 1,
      title: 'Lab Practical Work Rubric',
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
          name: 'Safety and Preparation',
          cells: [
            'Follows every safety rule, wears the right safety gear, and sets up the workspace carefully before starting.',
            'Follows most safety rules, wears the right safety gear, and sets up the workspace with only a small reminder.',
            'Needs reminders about safety rules, and sets up the workspace with help.',
            'Ignores safety rules, or starts without setting up the workspace properly.'
          ]
        },
        {
          name: 'Following the Method',
          cells: [
            'Follows every step of the method in order, and does not skip or rush any step.',
            'Follows most steps of the method in order, with only small mistakes.',
            'Misses some steps of the method, or does them out of order.',
            'Does not follow the method, and skips important steps.'
          ]
        },
        {
          name: 'Using Equipment Carefully',
          cells: [
            'Uses all equipment correctly and carefully, and puts it away clean and tidy.',
            'Uses equipment correctly most of the time, and puts it away neatly.',
            'Needs help to use equipment correctly, and leaves it untidy.',
            'Uses equipment carelessly, or breaks the rules for handling it.'
          ]
        },
        {
          name: 'Recording Results',
          cells: [
            'Records every result clearly and correctly, with neat tables or notes that are easy to read.',
            'Records most results clearly, with only a few small gaps.',
            'Records some results, but the notes are messy or incomplete.',
            'Records very few results, or the notes are missing.'
          ]
        },
        {
          name: 'Drawing Conclusions',
          cells: [
            'Explains clearly what the results mean, and links the conclusion to the evidence.',
            'Explains what the results mean, and gives a mostly clear conclusion.',
            'Gives a simple conclusion, but it is only weakly linked to the results.',
            'Gives no clear conclusion, or the conclusion does not match the results.'
          ]
        }
      ]
    }
  }
  ,
  {
    id: 'reading-comprehension',
    name: 'Reading comprehension',
    rubric: {
      version: 1,
      title: 'Reading Comprehension Rubric',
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
          name: 'Understanding the Text',
          cells: [
            'Understands the whole text well, can say what it is mostly about, and explains the main ideas clearly.',
            'Understands the text well and can say what it is mostly about, with only a few small gaps.',
            'Understands parts of the text, but the main idea is unclear or partly wrong.',
            'Shows little understanding of the text, and cannot say what it is mostly about.'
          ]
        },
        {
          name: 'Finding Key Details',
          cells: [
            'Finds all the important details in the text and points to the exact words or lines that show them.',
            'Finds most of the important details in the text.',
            'Finds some details, but misses important ones or mixes them up.',
            'Finds very few details from the text, or the details given are wrong.'
          ]
        },
        {
          name: 'Making Inferences',
          cells: [
            'Reads between the lines well, works out what the writer means but does not say directly, and explains how the text shows it.',
            'Usually works out what the writer means but does not say directly, and gives a reason from the text.',
            'Sometimes guesses what the writer means, but the guess is not well supported by the text.',
            'Does not work out anything beyond the exact words in the text, or guesses with no support from the text.'
          ]
        },
        {
          name: 'Vocabulary in Context',
          cells: [
            'Works out the meaning of new or hard words from the sentences around them, and can explain the words in a simple way.',
            'Works out the meaning of most new or hard words from the sentences around them.',
            'Works out some new words with help, but is stopped by hard words in places.',
            'Is stopped by new or hard words and cannot work out what they mean from the text.'
          ]
        },
        {
          name: 'Answering in Own Words',
          cells: [
            'Answers in their own clear words, without copying sentences from the text, and the answer is complete.',
            'Answers mostly in their own words, and the answer is mostly complete.',
            'Copies parts of the text instead of using their own words, or the answer is incomplete.',
            'Copies the text word for word, or gives no clear answer.'
          ]
        }
      ]
    }
  }
  ,
  {
    id: 'math-problem-solving',
    name: 'Math problem solving',
    rubric: {
      version: 1,
      title: 'Math Problem Solving Rubric',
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
          name: 'Understanding the Problem',
          cells: [
            'Reads the problem carefully, can say what it is asking, and picks out all the numbers and facts needed to solve it.',
            'Understands what the problem is asking and picks out most of the numbers and facts needed.',
            'Understands part of the problem, but misses some numbers or facts, or is unsure what is being asked.',
            'Does not understand what the problem is asking, and cannot pick out the numbers or facts needed.'
          ]
        },
        {
          name: 'Choosing a Strategy',
          cells: [
            'Chooses a clear, sensible way to solve the problem, such as drawing a picture, making a table, or working backwards, and it fits the problem well.',
            'Chooses a sensible way to solve the problem that mostly fits.',
            'Tries a way to solve the problem, but it only partly fits, or changes approach without finishing.',
            'Has no clear way to start, or the approach does not fit the problem at all.'
          ]
        },
        {
          name: 'Working and Calculations',
          cells: [
            'Shows all the working in a clear order, and every calculation is correct.',
            'Shows the working clearly, with only a few small calculation mistakes.',
            'Shows some working, but steps are missing or out of order, and several calculations are wrong.',
            'Shows little or no working, and most calculations are wrong or missing.'
          ]
        },
        {
          name: 'Checking the Answer',
          cells: [
            'Checks the answer carefully, for example by estimating or working backwards, and fixes any mistakes found.',
            'Checks the answer and fixes most mistakes found.',
            'Only checks the answer quickly, or checks it but leaves mistakes unfixed.',
            'Does not check the answer, even when it does not make sense.'
          ]
        },
        {
          name: 'Explaining the Solution',
          cells: [
            'Explains each step clearly in words, numbers or a drawing, so someone else can easily follow how the answer was reached.',
            'Explains most steps clearly, so the solution is easy to follow.',
            'Explains some steps, but parts are unclear or missing, so the solution is hard to follow.',
            'Gives little or no explanation, so it is not clear how the answer was reached.'
          ]
        }
      ]
    }
  }
];
