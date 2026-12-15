/*
  BOOKSHELF — the books behind the quote bank (bookshelf.html).
  --------------------------------------------------------------
  Seeded from the `origin` of entries in quotes-data.js. Quote counts, the
  year each book first shows up in the quote bank, and the sample quote are
  all computed at build time from quotes-data.js, so they stay in sync.

  To add a book: copy an entry. `origin` must match the quote bank's origin
  text exactly if you want its quotes counted and linked.
  Optional fields: note: "why it mattered", status: "reading" (shows a badge),
  color: "blue" | "ink" | "bronze" | "paper" | "navy" | "sand" (spine color;
  otherwise it cycles through those six in list order, so add new books at
  the end of the list to keep the other spines' colors).
  Spine thickness follows the quote count; there are no cover images.
*/

const bookshelf = {
  shelves: [
    { id: "money", title: "Money & investing" },
    { id: "business", title: "Business & building" },
    { id: "mind", title: "Mind, decisions & the future" }
  ],
  books: [
    { shelf: "money", title: "Rich Dad Poor Dad", author: "Robert T. Kiyosaki", origin: "Robert T. Kiyosaki, Rich Dad Poor Dad" },
    { shelf: "money", title: "Common Stocks and Uncommon Profits", author: "Philip A. Fisher", origin: "Philip A. Fisher, Common Stocks and Uncommon Profits" },
    { shelf: "money", title: "Conservative Investors Sleep Well", author: "Philip A. Fisher", origin: "Philip A. Fisher, Conservative Investors Sleep Well" },
    { shelf: "money", title: "Developing an Investment Philosophy", author: "Philip A. Fisher", origin: "Philip A. Fisher, Developing an Investment Philosophy" },
    { shelf: "money", title: "Invested", author: "Danielle Town", origin: "Danielle Town, Invested" },
    { shelf: "money", title: "I Will Teach You To Be Rich", author: "Ramit Sethi", origin: "Ramit Sethi, I Will Teach You To Be Rich" },
    { shelf: "money", title: "The Richest Man in Babylon", author: "George S. Clason", origin: "George S. Clason, The Richest Man in Babylon" },
    { shelf: "money", title: "Think and Grow Rich", author: "Napoleon Hill", origin: "Napoleon Hill, Think and Grow Rich" },

    { shelf: "business", title: "Zero to One", author: "Peter Thiel", origin: "Peter Thiel, Zero to One" },
    { shelf: "business", title: "Getting More", author: "Stuart Diamond", origin: "Stuart Diamond, Getting More" },
    { shelf: "business", title: "The Innovator's Dilemma", author: "Clayton M. Christensen", origin: "Clayton M. Christensen, The Innovator's Dilemma" },
    { shelf: "business", title: "Rework", author: "Jason Fried & David Hansson", origin: "Jason Fried & David Hansson, Rework" },
    { shelf: "business", title: "Change is Good... You Go First", author: "Mac Anderson & Tom Feltenstein", origin: "Mac Anderson & Tom Feltenstein, Change is Good... You Go First" },

    { shelf: "mind", title: "Thinking, Fast and Slow", author: "Daniel Kahneman", origin: "Daniel Kahneman, Thinking, Fast and Slow" },
    { shelf: "mind", title: "Thinking in Bets", author: "Annie Duke", origin: "Annie Duke, Thinking in Bets" },
    { shelf: "mind", title: "Predictably Irrational", author: "Dan Ariely", origin: "Dan Ariely, Predictably Irrational" },
    { shelf: "mind", title: "Reboot", author: "Jerry Colonna", origin: "Jerry Colonna, Reboot" },
    { shelf: "mind", title: "Superintelligence", author: "Nick Bostrom", origin: "Nick Bostrom, Superintelligence" },
    { shelf: "money", title: "100 Baggers", author: "Christopher Mayer", origin: "Christopher Mayer, 100 Baggers" },
    { shelf: "money", title: "The Dhandho Investor", author: "Mohnish Pabrai", origin: "Mohnish Pabrai, The Dhandho Investor" },
    { shelf: "business", title: "The 4-Hour Workweek", author: "Timothy Ferriss", origin: "Timothy Ferriss, The 4-Hour Workweek" },
    { shelf: "business", title: "Delivering Happiness", author: "Tony Hsieh", origin: "Tony Hsieh, Delivering Happiness" },
    { shelf: "mind", title: "Deep Medicine", author: "Eric Topol", origin: "Eric Topol, Deep Medicine" },
    { shelf: "mind", title: "The Sovereign Individual", author: "James Dale Davidson & William Rees-Mogg", origin: "James Dale Davidson & William Rees-Mogg, The Sovereign Individual" },
    { shelf: "mind", title: "How Emotions Are Made", author: "Lisa Feldman Barrett", origin: "Lisa Feldman Barrett, How Emotions Are Made" },
    { shelf: "mind", title: "Fooled by Randomness", author: "Nassim Nicholas Taleb", origin: "Nassim Nicholas Taleb, Fooled by Randomness" },
    { shelf: "money", title: "The Little Book That Beats the Market", author: "Joel Greenblatt", origin: "Joel Greenblatt, The Little Book That Beats the Market" },
    { shelf: "money", title: "Tax-Free Wealth", author: "Tom Wheelwright", origin: "Tom Wheelwright, Tax-Free Wealth" },
    { shelf: "mind", title: "Life 3.0", author: "Max Tegmark", origin: "Max Tegmark, Life 3.0" },
    { shelf: "money", title: "The Dao of Capital", author: "Mark Spitznagel", origin: "Mark Spitznagel, The Dao of Capital" },
    { shelf: "mind", title: "21 Lessons for the 21st Century", author: "Yuval Noah Harari", origin: "Yuval Noah Harari, 21 Lessons for the 21st Century" },
    { shelf: "money", title: "Your Money or Your Life", author: "Vicki Robin", origin: "Vicki Robin, Your Money or Your Life" },
    { shelf: "money", title: "The Bitcoin Standard", author: "Saifedean Ammous", origin: "Saifedean Ammous, The Bitcoin Standard" },
    { shelf: "mind", title: "The Language of Life", author: "Francis S. Collins", origin: "Francis S. Collins, The Language of Life", status: "reading" }
  ]
};
