// @flow strict
// Curated "factlets" shown in the hero band, at the end of articles and on the 404 page.
// Every entry needs a reputable source. Tags: Print, Web, Computing, Wildcard.
// Keep wildcards at roughly a fifth of the list.

export type Factlet = {
  tag: 'Print' | 'Web' | 'Computing' | 'Wildcard',
  text: string,
  source: string,
  sourceLabel: string,
};

const factlets: Array<Factlet> = [
  // Print
  {
    tag: 'Print',
    text: 'Movable type is about four centuries older than Gutenberg. Bi Sheng made it from baked clay in China around 1040.',
    source: 'https://en.wikipedia.org/wiki/Bi_Sheng',
    sourceLabel: 'Wikipedia: Bi Sheng',
  },
  {
    tag: 'Print',
    text: 'The oldest surviving book printed with movable metal type is the Jikji, printed in Korea in 1377, decades before Gutenberg’s Bible.',
    source: 'https://en.wikipedia.org/wiki/Jikji',
    sourceLabel: 'Wikipedia: Jikji',
  },
  {
    tag: 'Print',
    text: 'Fewer than 50 copies of the Gutenberg Bible survive, and only about a fifth of those are complete.',
    source: 'https://en.wikipedia.org/wiki/Gutenberg_Bible',
    sourceLabel: 'Wikipedia: Gutenberg Bible',
  },
  {
    tag: 'Print',
    text: '“Upper case” and “lower case” are literal: printers kept capital letters in the upper of two type cases and small letters in the lower one.',
    source: 'https://en.wikipedia.org/wiki/Letter_case',
    sourceLabel: 'Wikipedia: Letter case',
  },
  {
    tag: 'Print',
    text: 'The space between lines of text is called “leading” because typesetters once added thin strips of lead between lines of type.',
    source: 'https://en.wikipedia.org/wiki/Leading',
    sourceLabel: 'Wikipedia: Leading',
  },
  {
    tag: 'Print',
    text: 'A “rubric” was originally a heading written in red ink. The word comes from the Latin for red ochre.',
    source: 'https://en.wikipedia.org/wiki/Rubric',
    sourceLabel: 'Wikipedia: Rubric',
  },
  {
    tag: 'Print',
    text: '“Stereotype” and “cliché” both started as printing terms for a solid metal plate cast from set type, reused over and over.',
    source: 'https://en.wikipedia.org/wiki/Stereotype_(printing)',
    sourceLabel: 'Wikipedia: Stereotype (printing)',
  },
  {
    tag: 'Print',
    text: 'Within about 50 years of Gutenberg’s press, European printers had produced more than twenty million volumes.',
    source: 'https://en.wikipedia.org/wiki/Printing_press',
    sourceLabel: 'Wikipedia: Printing press',
  },

  // Web
  {
    tag: 'Web',
    text: 'In 1945, Vannevar Bush described the “memex”, a desk that linked documents by association. It was hypertext, decades early.',
    source: 'https://en.wikipedia.org/wiki/As_We_May_Think',
    sourceLabel: 'Wikipedia: As We May Think',
  },
  {
    tag: 'Web',
    text: 'Ted Nelson coined the word “hypertext” in 1963.',
    source: 'https://en.wikipedia.org/wiki/Ted_Nelson',
    sourceLabel: 'Wikipedia: Ted Nelson',
  },
  {
    tag: 'Web',
    text: 'In 1968, Douglas Engelbart demoed the computer mouse, hypertext links and video conferencing in a single presentation, now called “the Mother of All Demos”.',
    source: 'https://en.wikipedia.org/wiki/The_Mother_of_All_Demos',
    sourceLabel: 'Wikipedia: The Mother of All Demos',
  },
  {
    tag: 'Web',
    text: 'The first message sent over ARPANET, in 1969, was meant to be “LOGIN”. The system crashed after “LO”.',
    source: 'https://en.wikipedia.org/wiki/ARPANET',
    sourceLabel: 'Wikipedia: ARPANET',
  },
  {
    tag: 'Web',
    text: 'Ray Tomlinson picked the @ sign for email addresses in 1971 because it wasn’t used in anyone’s name.',
    source: 'https://en.wikipedia.org/wiki/Ray_Tomlinson',
    sourceLabel: 'Wikipedia: Ray Tomlinson',
  },
  {
    tag: 'Web',
    text: 'Tim Berners-Lee’s 1989 proposal for the web came back from his manager with a note: “Vague but exciting”.',
    source: 'https://home.cern/science/computing/birth-web',
    sourceLabel: 'CERN: The birth of the Web',
  },
  {
    tag: 'Web',
    text: 'The first web server was a NeXT computer at CERN with a handwritten label: “This machine is a server. DO NOT POWER IT DOWN!!”',
    source: 'https://en.wikipedia.org/wiki/CERN_httpd',
    sourceLabel: 'Wikipedia: CERN httpd',
  },
  {
    tag: 'Web',
    text: 'The first web browser was called WorldWideWeb. It was later renamed Nexus to avoid confusion with the web itself.',
    source: 'https://en.wikipedia.org/wiki/WorldWideWeb',
    sourceLabel: 'Wikipedia: WorldWideWeb',
  },
  {
    tag: 'Web',
    text: 'In April 1993, CERN released the web’s software into the public domain, so anyone could use it without paying royalties.',
    source: 'https://home.cern/science/computing/birth-web',
    sourceLabel: 'CERN: The birth of the Web',
  },
  {
    tag: 'Web',
    text: 'The first version of JavaScript was written by Brendan Eich in about ten days in 1995.',
    source: 'https://en.wikipedia.org/wiki/JavaScript',
    sourceLabel: 'Wikipedia: JavaScript',
  },
  {
    tag: 'Web',
    text: 'HTTP status 418 means “I’m a teapot”. It began as an April Fools’ joke in a 1998 internet standard.',
    source: 'https://en.wikipedia.org/wiki/Hyper_Text_Coffee_Pot_Control_Protocol',
    sourceLabel: 'Wikipedia: Hyper Text Coffee Pot Control Protocol',
  },

  // Computing
  {
    tag: 'Computing',
    text: 'In 1843, Ada Lovelace published an algorithm for Charles Babbage’s Analytical Engine. It is often called the first computer program.',
    source: 'https://en.wikipedia.org/wiki/Ada_Lovelace',
    sourceLabel: 'Wikipedia: Ada Lovelace',
  },
  {
    tag: 'Computing',
    text: '“Computer” used to be a job title: people, often women, who did long calculations by hand.',
    source: 'https://en.wikipedia.org/wiki/Computer_(occupation)',
    sourceLabel: 'Wikipedia: Computer (occupation)',
  },
  {
    tag: 'Computing',
    text: 'In 1947, engineers on the Harvard Mark II found a moth in a relay and taped it into their logbook as the “first actual case of bug being found”.',
    source: 'https://americanhistory.si.edu/collections/object/nmah_334663',
    sourceLabel: 'Smithsonian: Log book with computer bug',
  },
  {
    tag: 'Computing',
    text: 'The phrase “software engineering” gained wide use after a 1968 NATO conference that set out to tackle the “software crisis”.',
    source: 'https://en.wikipedia.org/wiki/Software_engineering',
    sourceLabel: 'Wikipedia: Software engineering',
  },
  {
    tag: 'Computing',
    text: 'The Apollo Guidance Computer’s programs were woven by hand into “core rope memory”. Engineers nicknamed it LOL memory, after the “little old ladies” who wove it.',
    source: 'https://en.wikipedia.org/wiki/Core_rope_memory',
    sourceLabel: 'Wikipedia: Core rope memory',
  },
  {
    tag: 'Computing',
    text: 'The QWERTY keyboard layout comes from Christopher Latham Sholes’s typewriter of the 1870s.',
    source: 'https://en.wikipedia.org/wiki/QWERTY',
    sourceLabel: 'Wikipedia: QWERTY',
  },
  {
    tag: 'Computing',
    text: 'Many systems count time in seconds since 1 January 1970. Signed 32-bit counters run out on 19 January 2038.',
    source: 'https://en.wikipedia.org/wiki/Year_2038_problem',
    sourceLabel: 'Wikipedia: Year 2038 problem',
  },
  {
    tag: 'Computing',
    text: 'Linus Torvalds started Git in April 2005, and within days Git was managing its own source code.',
    source: 'https://en.wikipedia.org/wiki/Git',
    sourceLabel: 'Wikipedia: Git',
  },

  // Wildcard
  {
    tag: 'Wildcard',
    text: 'An octopus has three hearts.',
    source: 'https://ocean.si.edu/ocean-life/invertebrates/how-many-hearts-does-octopus-have',
    sourceLabel: 'Smithsonian Ocean',
  },
  {
    tag: 'Wildcard',
    text: 'A day on Venus is longer than its year: it takes 243 Earth days to spin once, but only 225 to orbit the Sun.',
    source: 'https://science.nasa.gov/venus/venus-facts/',
    sourceLabel: 'NASA: Venus facts',
  },
  {
    tag: 'Wildcard',
    text: 'Botanically, bananas are berries and strawberries are not.',
    source: 'https://en.wikipedia.org/wiki/Berry_(botany)',
    sourceLabel: 'Wikipedia: Berry (botany)',
  },
  {
    tag: 'Wildcard',
    text: 'Wombats produce cube-shaped droppings.',
    source: 'https://en.wikipedia.org/wiki/Wombat',
    sourceLabel: 'Wikipedia: Wombat',
  },
  {
    tag: 'Wildcard',
    text: 'Teaching at the University of Oxford began before the Aztec capital, Tenochtitlan, was founded.',
    source: 'https://en.wikipedia.org/wiki/University_of_Oxford',
    sourceLabel: 'Wikipedia: University of Oxford',
  },
  {
    tag: 'Wildcard',
    text: 'Sunlight takes about eight minutes to reach Earth, so you always see the Sun as it was a few minutes ago.',
    source: 'https://science.nasa.gov/sun/facts/',
    sourceLabel: 'NASA: Sun facts',
  },
];

export default factlets;
