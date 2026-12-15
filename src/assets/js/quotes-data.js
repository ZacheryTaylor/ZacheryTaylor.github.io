/*
  QUOTE BANK
  ----------
  Add a new entry by copying the template below and pasting it inside the
  quoteBank array. Keep the trailing comma after each entry except you may
  leave one on the last entry too -- trailing commas are safe in JS arrays.

  TEMPLATE:
  {
    id: "q000",              // unique id, just increment the number
    quote: "The quote text goes here.",
    origin: "Author / Book / Context",
    date: "2026-08-04",       // date you logged it, YYYY-MM-DD
    tags: ["discipline", "engineering"], // optional, used by search
    favorite: false           // set true to pre-star it
  }
*/

const quoteBank = [
  {
    id: "q001",
    quote: "There is a difference between being poor and being broke. Broke is temporary. Poor is eternal.",
    origin: "Robert T. Kiyosaki, Rich Dad Poor Dad",
    date: "2020",
    tags: ["mindset"],
    favorite: false
  },
  {
    id: "q002",
    quote: "Learn from the push [of life] and move on.",
    origin: "Robert T. Kiyosaki, Rich Dad Poor Dad",
    date: "2020",
    tags: ["adversity"],
    favorite: false
  },
  {
    id: "q003",
    quote: "You're only poor if you give up.",
    origin: "Robert T. Kiyosaki, Rich Dad Poor Dad",
    date: "2020",
    tags: ["mindset"],
    favorite: false
  },
  {
    id: "q004",
    quote: "You wanted to win, but the fear of losing was greater than the excitement of winning.",
    origin: "Robert T. Kiyosaki, Rich Dad Poor Dad",
    date: "2020",
    tags: ["mindset"],
    favorite: false
  },
  {
    id: "q005",
    quote: "Learn to use your emotions to think, not think with your emotions.",
    origin: "Robert T. Kiyosaki, Rich Dad Poor Dad",
    date: "2020",
    tags: ["psychology"],
    favorite: false
  },
  {
    id: "q006",
    quote: "A job is only a short-term solution to a long-term problem.",
    origin: "Robert T. Kiyosaki, Rich Dad Poor Dad",
    date: "2020",
    tags: ["mindset"],
    favorite: false
  },
  {
    id: "q007",
    quote: "Rich people acquire assets. The poor and middle class acquire liabilities that they think are assets.",
    origin: "Robert T. Kiyosaki, Rich Dad Poor Dad",
    date: "2020",
    tags: ["assets"],
    favorite: false
  },
  {
    id: "q008",
    quote: "Don't be too proud to admit something doesn't make sense.",
    origin: "Robert T. Kiyosaki, Rich Dad Poor Dad",
    date: "2020",
    tags: ["learning"],
    favorite: true
  },
  {
    id: "q009",
    quote: "Money only accentuates the cash-flow pattern running in your head.",
    origin: "Robert T. Kiyosaki, Rich Dad Poor Dad",
    date: "2020",
    tags: ["assets"],
    favorite: false
  },
  {
    id: "q010",
    quote: "Financial Aptitude - what you do with your money once you make it.",
    origin: "Robert T. Kiyosaki, Rich Dad Poor Dad",
    date: "2020",
    tags: ["assets"],
    favorite: true
  },
  {
    id: "q011",
    quote: "If you have dug yourself into a hole... stop digging.",
    origin: "Robert T. Kiyosaki, Rich Dad Poor Dad",
    date: "2020",
    tags: ["mindset"],
    favorite: false
  },
  {
    id: "q012",
    quote: "The fear of being different prevents most people from seeking new ways to solve their problems.",
    origin: "Robert T. Kiyosaki, Rich Dad Poor Dad",
    date: "2020",
    tags: ["mindset"],
    favorite: false
  },
  {
    id: "q013",
    quote: "An intelligent person hires people who are more intelligent than they are.",
    origin: "Robert T. Kiyosaki, Rich Dad Poor Dad",
    date: "2020",
    tags: ["business"],
    favorite: false
  },
  {
    id: "q014",
    quote: "Schools are designed to create good employees, instead of employers.",
    origin: "Robert T. Kiyosaki, Rich Dad Poor Dad",
    date: "2020",
    tags: ["business","school"],
    favorite: false
  },
  {
    id: "q015",
    quote: "Don't let your expenses grow with your income.",
    origin: "Robert T. Kiyosaki, Rich Dad Poor Dad",
    date: "2020",
    tags: ["assets"],
    favorite: false
  },
  {
    id: "q016",
    quote: "Wealth is a person's ability to survive so many number of days forward. If I stopped working today, how long could I survive?",
    origin: "Robert T. Kiyosaki, Rich Dad Poor Dad",
    date: "2020",
    tags: ["assets"],
    favorite: false
  },
  {
    id: "q017",
    quote: "I'm not in the hamburger business. My business is real estate. Now the largest single owner of real estate in the world, more than the Catholic Church.",
    origin: "Ray Kroc, McDonald's",
    date: "2020",
    tags: ["assets"],
    favorite: false
  },
  {
    id: "q018",
    quote: "Don't confuse your profession with your business.",
    origin: "Robert T. Kiyosaki, Rich Dad Poor Dad",
    date: "2020",
    tags: ["business"],
    favorite: false
  },
  {
    id: "q019",
    quote: "Financial struggle is often the result of people working all their lives for someone else.",
    origin: "Robert T. Kiyosaki, Rich Dad Poor Dad",
    date: "2020",
    tags: ["business"],
    favorite: false
  },
  {
    id: "q020",
    quote: "Acquire assets you LOVE. If you don't love it, you won't take care of it.",
    origin: "Robert T. Kiyosaki, Rich Dad Poor Dad",
    date: "2020",
    tags: ["assets"],
    favorite: false
  },
  {
    id: "q021",
    quote: "Keep your day job, be a great hardworking employee, but keep building that asset column.",
    origin: "Robert T. Kiyosaki, Rich Dad Poor Dad",
    date: "2020",
    tags: ["assets"],
    favorite: false
  },
  {
    id: "q022",
    quote: "An employee with a safe, secure job, without financial aptitude, has no escape.",
    origin: "Robert T. Kiyosaki, Rich Dad Poor Dad",
    date: "2020",
    tags: ["mindset"],
    favorite: false
  },
  {
    id: "q023",
    quote: "Invest in companies you wish you could buy, instead of just invest in.",
    origin: "Robert T. Kiyosaki, Rich Dad Poor Dad",
    date: "2020",
    tags: ["assets"],
    favorite: false
  },
  {
    id: "q024",
    quote: "Each dollar in my asset column is a great employee, working hard to make more employees and buy the boss a new Porsche.",
    origin: "Robert T. Kiyosaki, Rich Dad Poor Dad",
    date: "2020",
    tags: ["assets","business"],
    favorite: false
  },
  {
    id: "q025",
    quote: "It was full of turmoil, and it was exciting.",
    origin: "Robert T. Kiyosaki, Rich Dad Poor Dad",
    date: "2020",
    tags: ["business","mindset"],
    favorite: false
  },
  {
    id: "q026",
    quote: "Don't just sit there and wait for the right opportunity to come your way.",
    origin: "Robert T. Kiyosaki, Rich Dad Poor Dad",
    date: "2020",
    tags: ["business"],
    favorite: false
  },
  {
    id: "q027",
    quote: "Money is not REAL.",
    origin: "ZT",
    date: "2020",
    tags: ["assets"],
    favorite: false
  },
  {
    id: "q028",
    quote: "The single most powerful asset we all have is our mind. If it is trained well, it can create enormous wealth.",
    origin: "Robert T. Kiyosaki, Rich Dad Poor Dad",
    date: "2020",
    tags: ["business"],
    favorite: false
  },
  {
    id: "q029",
    quote: "Plant seeds in your asset column.",
    origin: "Robert T. Kiyosaki, Rich Dad Poor Dad",
    date: "2020",
    tags: ["assets"],
    favorite: false
  },
  {
    id: "q030",
    quote: "The problem with 'secure' investments is that they are often sanitized, that is, made so safe that the gains are less.",
    origin: "Robert T. Kiyosaki, Rich Dad Poor Dad",
    date: "2020",
    tags: ["assets"],
    favorite: false
  },
  {
    id: "q031",
    quote: "Winners are not afraid of losing. But losers are. Failure is part of the process of success. People who avoid failure also avoid success.",
    origin: "Robert T. Kiyosaki, Rich Dad Poor Dad",
    date: "2020",
    tags: ["mindset"],
    favorite: false
  },
  {
    id: "q032",
    quote: "Learn how to put the pieces together.\n1. Find an opportunity that everyone else missed.\n2. Raise money.\n3. Organize smart people.",
    origin: "Robert T. Kiyosaki, Rich Dad Poor Dad",
    date: "2020",
    tags: ["business"],
    favorite: false
  },
  {
    id: "q033",
    quote: "Don't let the only skill you know to make money be to 'work hard'.",
    origin: "Robert T. Kiyosaki, Rich Dad Poor Dad",
    date: "2020",
    tags: ["mindset"],
    favorite: false
  },
  {
    id: "q034",
    quote: "Workers work hard enough to not be fired, and owners pay just enough so that workers won't quit.",
    origin: "Robert T. Kiyosaki, Rich Dad Poor Dad",
    date: "2020",
    tags: ["business"],
    favorite: false
  },
  {
    id: "q035",
    quote: "Seek work for what you'll learn, not what you'll earn.",
    origin: "Robert T. Kiyosaki, Rich Dad Poor Dad",
    date: "2020",
    tags: ["business","career"],
    favorite: true
  },
  {
    id: "q036",
    quote: "I have never met a rich person who has never lost money. If you hate risk and worry, start early.",
    origin: "Robert T. Kiyosaki, Rich Dad Poor Dad",
    date: "2020",
    tags: ["business"],
    favorite: false
  },
  {
    id: "q038",
    quote: "Everyone wants to go to Heaven, but no one wants to die.",
    origin: "Robert T. Kiyosaki, Rich Dad Poor Dad",
    date: "2020",
    tags: ["assets"],
    favorite: false
  },
  {
    id: "q039",
    quote: "Failure inspires winners. Failure defeats losers.",
    origin: "Robert T. Kiyosaki, Rich Dad Poor Dad",
    date: "2020",
    tags: ["mindset"],
    favorite: false
  },
  {
    id: "q040",
    quote: "You play to win the game.",
    origin: "ZT",
    date: "2020",
    tags: ["mindset"],
    favorite: false
  },
  {
    id: "q041",
    quote: "Overcoming Cynicism - Our doubts often paralyze us.",
    origin: "Robert T. Kiyosaki, Rich Dad Poor Dad",
    date: "2020",
    tags: ["mindset"],
    favorite: false
  },
  {
    id: "q042",
    quote: "Don't take risk advice from someone who hasn't dealt with that risk.",
    origin: "Robert T. Kiyosaki, Rich Dad Poor Dad",
    date: "2020",
    tags: ["assets","business"],
    favorite: false
  },
  {
    id: "q043",
    quote: "Overcoming Laziness - Don't be busy to stay busy, as a way of avoiding something you do not want to face.",
    origin: "Robert T. Kiyosaki, Rich Dad Poor Dad",
    date: "2020",
    tags: ["mindset"],
    favorite: true
  },
  {
    id: "q044",
    quote: "How can I afford to never work again?",
    origin: "Robert T. Kiyosaki, Rich Dad Poor Dad",
    date: "2020",
    tags: ["mindset"],
    favorite: false
  },
  {
    id: "q045",
    quote: "Pay yourself FIRST.",
    origin: "Robert T. Kiyosaki, Rich Dad Poor Dad",
    date: "2020",
    tags: ["assets"],
    favorite: false
  },
  {
    id: "q046",
    quote: "If I had paid myself last, I would have felt no pressure, but I'd be broke.",
    origin: "Robert T. Kiyosaki, Rich Dad Poor Dad",
    date: "2020",
    tags: ["assets"],
    favorite: false
  },
  {
    id: "q047",
    quote: "If I pay myself first, I get financially stronger, mentally and fiscally.",
    origin: "Robert T. Kiyosaki, Rich Dad Poor Dad",
    date: "2020",
    tags: ["assets"],
    favorite: false
  },
  {
    id: "q048",
    quote: "There is gold everywhere. Most people are not trained to see it.",
    origin: "Robert T. Kiyosaki, Rich Dad Poor Dad",
    date: "2020",
    tags: ["assets"],
    favorite: false
  },
  {
    id: "q049",
    quote: "Don't wants: to be a slave to my job.\nto miss out on the world.\nto miss out on my kids' lives.\nto work for money.",
    origin: "Robert T. Kiyosaki, Rich Dad Poor Dad",
    date: "2020",
    tags: ["assets"],
    favorite: true
  },
  {
    id: "q050",
    quote: "Buy the pie, and cut it in pieces. Most people look for what they can afford, so they look too small.",
    origin: "Robert T. Kiyosaki, Rich Dad Poor Dad",
    date: "2020",
    tags: ["assets"],
    favorite: false
  },
  {
    id: "q051",
    quote: "Small people remain small because they think small; act alone or don't act at all.",
    origin: "Robert T. Kiyosaki, Rich Dad Poor Dad",
    date: "2020",
    tags: ["assets"],
    favorite: false
  },
  {
    id: "q052",
    quote: "The basic ideas of investing are to look at stocks as businesses, use market fluctuations to your advantage, and seek a Margin of Safety.",
    origin: "Danielle Town, Invested",
    date: "2020",
    tags: ["assets"],
    favorite: false
  },
  {
    id: "q053",
    quote: "You have to invest just to tread water. Saving loses you 3% every year.",
    origin: "Danielle Town, Invested",
    date: "2020",
    tags: ["assets"],
    favorite: false
  },
  {
    id: "q054",
    quote: "Conscious learning becomes unconscious knowledge.",
    origin: "Danielle Town, Invested",
    date: "2020",
    tags: ["business"],
    favorite: false
  },
  {
    id: "q055",
    quote: "Your NUMBER is the amount of money you need saved before you can quit your job, if you want to.",
    origin: "Danielle Town, Invested",
    date: "2020",
    tags: ["assets"],
    favorite: false
  },
  {
    id: "q056",
    quote: "As a consumer, you vote every single day with your dollars. If you bought organic, it encouraged more organic.",
    origin: "Danielle Town, Invested",
    date: "2020",
    tags: ["business"],
    favorite: false
  },
  {
    id: "q057",
    quote: "Vote for companies that have a mission to change the world for the better, not just the short-term bottom dollar.",
    origin: "Danielle Town, Invested",
    date: "2020",
    tags: ["assets"],
    favorite: false
  },
  {
    id: "q058",
    quote: "Efficient Market Hypothesis - The market constantly prices in information, therefore it is always 'accurate' to value.",
    origin: "Danielle Town, Invested",
    date: "2020",
    tags: ["business"],
    favorite: false
  },
  {
    id: "q059",
    quote: "An Event - An unexpected, yet temporary and rectifiable, disaster that creates short-to-medium term uncertainty about the cash flow of a company.",
    origin: "Danielle Town, Invested",
    date: "2020",
    tags: ["assets","business"],
    favorite: false
  },
  {
    id: "q060",
    quote: "Circle of Competence:\nWhat do I vote for with my money?\nWhat am I passionate about?\nWhere do I make my money?",
    origin: "Danielle Town, Invested",
    date: "2020",
    tags: ["assets","business"],
    favorite: true
  },
  {
    id: "q061",
    quote: "Moat - A competitive advantage that cannot be separated from their business and is difficult and/or expensive to overcome as a competitor or consumer.",
    origin: "Danielle Town, Invested",
    date: "2020",
    tags: ["business"],
    favorite: false
  },
  {
    id: "q062",
    quote: "Moat #1: Brand\nSometimes created by being the first mover. The industry identified with them.",
    origin: "Danielle Town, Invested",
    date: "2020",
    tags: ["assets"],
    favorite: false
  },
  {
    id: "q063",
    quote: "Moat #2: Switching\nDifficult/expensive/painful to switch away. Apple iPhone, Laptop, iPad = you aren't buying a Samsung desktop.",
    origin: "Danielle Town, Invested",
    date: "2020",
    tags: ["assets"],
    favorite: false
  },
  {
    id: "q064",
    quote: "Moat #2.5: Network Effects\nIf your friend group or market is all using the same thing you won't change to leave them.",
    origin: "Danielle Town, Invested",
    date: "2020",
    tags: ["assets"],
    favorite: false
  },
  {
    id: "q065",
    quote: "Moat #3: Toll Bridge\nThe only product in a big niche. Typically via government regulation.",
    origin: "Danielle Town, Invested",
    date: "2020",
    tags: ["assets"],
    favorite: false
  },
  {
    id: "q066",
    quote: "Moat #4: Secrets\nPatents, trade secrets, or intellectual property. Similarly, something that isn't patented so that people can't reverse engineer it.",
    origin: "Danielle Town, Invested",
    date: "2020",
    tags: ["assets"],
    favorite: false
  },
  {
    id: "q067",
    quote: "Moat #5: Price\nA company is the low-cost provider because it can make something the cheapest. Costco can undercut almost all retailers because of how it buys/markets/sells products.",
    origin: "Danielle Town, Invested",
    date: "2020",
    tags: ["assets"],
    favorite: false
  },
  {
    id: "q068",
    quote: "Invest in a business an idiot could run, one day an idiot will.",
    origin: "Danielle Town, Invested",
    date: "2020",
    tags: ["mindset"],
    favorite: false
  },
  {
    id: "q069",
    quote: "Margin of Safety - A price below the company's value that will protect us from most mistakes.",
    origin: "Danielle Town, Invested",
    date: "2020",
    tags: ["assets"],
    favorite: false
  },
  {
    id: "q070",
    quote: "Avoid regret, but ruthlessly assess why you made that mistake.",
    origin: "Danielle Town, Invested",
    date: "2020",
    tags: ["mindset","business"],
    favorite: true
  },
  {
    id: "q071",
    quote: "Be ready to run outside with a washtub when it's raining gold.",
    origin: "Warren Buffett",
    date: "2020",
    tags: ["business"],
    favorite: true
  },
  {
    id: "q072",
    quote: "Only sell when the STORY changes. Buy as if you will hold the company forever.",
    origin: "Danielle Town, Invested",
    date: "2020",
    tags: ["assets"],
    favorite: false
  },
  {
    id: "q073",
    quote: "Every credit card you own should have automatic payments setup for the full amount.",
    origin: "Ramit Sethi, I Will Teach You To Be Rich",
    date: "2020",
    tags: ["credit"],
    favorite: false
  },
  {
    id: "q074",
    quote: "Credit Score Breakdown:\nPayment History - 35%, Amounts Owed - 30%, Length of History - 15%, New Credit - 10%, Types of Credit - 10%.",
    origin: "Ramit Sethi, I Will Teach You To Be Rich",
    date: "2020",
    tags: ["credit"],
    favorite: false
  },
  {
    id: "q075",
    quote: "Be a deadbeat to the credit card companies.",
    origin: "Ramit Sethi, I Will Teach You To Be Rich",
    date: "2020",
    tags: ["credit"],
    favorite: false
  },
  {
    id: "q076",
    quote: "Financial 'experts' hid bad performance by removing them from the dataset.",
    origin: "Ramit Sethi, I Will Teach You To Be Rich",
    date: "2020",
    tags: ["assets"],
    favorite: false
  },
  {
    id: "q077",
    quote: "80% of Millionaires are 1st time family Millionaires.",
    origin: "ZT",
    date: "2020",
    tags: ["mindset"],
    favorite: false
  },
  {
    id: "q078",
    quote: "There isn't a single hand-picked 20-year period where the S&P500 has lost money.",
    origin: "ZT",
    date: "2020",
    tags: ["assets"],
    favorite: false
  },
  {
    id: "q079",
    quote: "Does the company have products or services with sufficient market potential to make possible a sizeable increase in sales for at least several years?",
    origin: "Philip A. Fisher, Common Stocks and Uncommon Profits",
    date: "2020",
    tags: ["credit"],
    favorite: false
  },
  {
    id: "q080",
    quote: "Does the management have a determination to continue to develop products or processes that will further increase total sales when attractive product lines have largely been exploited?",
    origin: "Philip A. Fisher, Common Stocks and Uncommon Profits",
    date: "2020",
    tags: ["assets"],
    favorite: false
  },
  {
    id: "q081",
    quote: "How effective are the company's research and development efforts in relation to its size?",
    origin: "Philip A. Fisher, Common Stocks and Uncommon Profits",
    date: "2020",
    tags: ["assets"],
    favorite: false
  },
  {
    id: "q082",
    quote: "Does the company have an above-average sales organization?",
    origin: "Philip A. Fisher, Common Stocks and Uncommon Profits",
    date: "2020",
    tags: ["assets"],
    favorite: false
  },
  {
    id: "q083",
    quote: "Does the company have a worthwhile profit margin?",
    origin: "Philip A. Fisher, Common Stocks and Uncommon Profits",
    date: "2020",
    tags: ["assets"],
    favorite: false
  },
  {
    id: "q084",
    quote: "What is the company doing to maintain or improve profit margins?",
    origin: "Philip A. Fisher, Common Stocks and Uncommon Profits",
    date: "2020",
    tags: ["assets"],
    favorite: false
  },
  {
    id: "q085",
    quote: "Does the company have outstanding labor and personnel relations?",
    origin: "Philip A. Fisher, Common Stocks and Uncommon Profits",
    date: "2020",
    tags: ["assets"],
    favorite: false
  },
  {
    id: "q086",
    quote: "Does the company have outstanding executive relations?",
    origin: "Philip A. Fisher, Common Stocks and Uncommon Profits",
    date: "2020",
    tags: ["assets"],
    favorite: false
  },
  {
    id: "q087",
    quote: "Does the company have depth to its management?",
    origin: "Philip A. Fisher, Common Stocks and Uncommon Profits",
    date: "2020",
    tags: ["assets"],
    favorite: false
  },
  {
    id: "q088",
    quote: "How good are the company's cost analysis and accounting controls?",
    origin: "Philip A. Fisher, Common Stocks and Uncommon Profits",
    date: "2020",
    tags: ["assets"],
    favorite: false
  },
  {
    id: "q089",
    quote: "Are there other aspects of the business somewhat peculiar to the industry involved, which will give the investor important clues as to how outstanding the company may be in relation to its competition?",
    origin: "Philip A. Fisher, Common Stocks and Uncommon Profits",
    date: "2020",
    tags: ["assets"],
    favorite: false
  },
  {
    id: "q090",
    quote: "Does the company have a short-range or long-range outlook in regard to profits?",
    origin: "Philip A. Fisher, Common Stocks and Uncommon Profits",
    date: "2020",
    tags: ["assets"],
    favorite: false
  },
  {
    id: "q091",
    quote: "In the foreseeable future will the growth of the company require sufficient equity financing so that the larger number of shares then outstanding will largely cancel the existing stockholders' benefit from this anticipated growth?",
    origin: "Philip A. Fisher, Common Stocks and Uncommon Profits",
    date: "2020",
    tags: ["assets"],
    favorite: false
  },
  {
    id: "q092",
    quote: "Does the management talk freely to investors about its affairs when things are going well but clam up when troubles and disappointments occur?",
    origin: "Philip A. Fisher, Common Stocks and Uncommon Profits",
    date: "2020",
    tags: ["assets"],
    favorite: false
  },
  {
    id: "q093",
    quote: "Does the company have a management of unquestionable integrity?",
    origin: "Philip A. Fisher, Common Stocks and Uncommon Profits",
    date: "2020",
    tags: ["assets"],
    favorite: false
  },
  {
    id: "q094",
    quote: "It is important to view knowledge as a sort of semantic tree - make sure you understand the fundamental principles, i.e. the trunk and big branches, before you get into the leaves/details or there is nothing for them to hang on to.",
    origin: "Elon Musk",
    date: "2020",
    tags: ["mindset","career"],
    favorite: true
  },
  {
    id: "q095",
    quote: "Companies that are the most desirable:\nWorking on the frontiers of technology.\nVarious new products and processes.",
    origin: "Philip A. Fisher, Common Stocks and Uncommon Profits",
    date: "2020",
    tags: ["business"],
    favorite: false
  },
  {
    id: "q096",
    quote: "Postponing an attractive purchase because of fear of what the general market might do will, over the years, prove very costly.",
    origin: "Philip A. Fisher, Common Stocks and Uncommon Profits",
    date: "2020",
    tags: ["assets"],
    favorite: false
  },
  {
    id: "q097",
    quote: "Reasons to Sell:\n1. A mistake has been made in purchasing.\n2. A deteriorating business or losing its 15 points.\n3. Opportunities for attractive investments are hard to find.",
    origin: "Philip A. Fisher, Common Stocks and Uncommon Profits",
    date: "2020",
    tags: ["assets"],
    favorite: false
  },
  {
    id: "q098",
    quote: "The stock ran up, it can't go up anymore... Is it still the right company?",
    origin: "Philip A. Fisher, Common Stocks and Uncommon Profits",
    date: "2020",
    tags: ["assets"],
    favorite: false
  },
  {
    id: "q099",
    quote: "Managements with inefficient and sub-standard operations do NOT meet the 15 Points.",
    origin: "Philip A. Fisher, Common Stocks and Uncommon Profits",
    date: "2020",
    tags: ["assets"],
    favorite: false
  },
  {
    id: "q100",
    quote: "Good management teams DON'T just pile up cash.",
    origin: "Philip A. Fisher, Common Stocks and Uncommon Profits",
    date: "2020",
    tags: ["assets"],
    favorite: false
  },
  {
    id: "q101",
    quote: "Misconceptions of who benefits from dividends:\nIf it's the right company and you are just doing a DRIP method then the dividend is losing you upwards of 20% in taxes.",
    origin: "Philip A. Fisher, Common Stocks and Uncommon Profits",
    date: "2020",
    tags: ["assets"],
    favorite: false
  },
  {
    id: "q102",
    quote: "Misconceptions of who benefits from dividends:\nA fast growing company with great management will out-pace even a high yield with ease.",
    origin: "Philip A. Fisher, Common Stocks and Uncommon Profits",
    date: "2020",
    tags: ["assets"],
    favorite: false
  },
  {
    id: "q103",
    quote: "Misconceptions of who benefits from dividends:\nManagement teams get put into a situation where they have to continue the dividend, even if they find a better opportunity to spend earnings, for fear of losing long term shareholders who rely on that dividend.",
    origin: "Philip A. Fisher, Common Stocks and Uncommon Profits",
    date: "2020",
    tags: ["assets"],
    favorite: false
  },
  {
    id: "q104",
    quote: "Misconceptions of who benefits from dividends:\nLike a farmer who rushes his magnificent livestock to market the minute he can sell them rather than raising them to the point where he can get the maximum price above his costs.",
    origin: "Philip A. Fisher, Common Stocks and Uncommon Profits",
    date: "2020",
    tags: ["assets"],
    favorite: false
  },
  {
    id: "q105",
    quote: "Money is just an information system for the allocation of labor.",
    origin: "Elon Musk",
    date: "2020",
    tags: ["business","mindset"],
    favorite: true
  },
  {
    id: "q106",
    quote: "Don't let a bad company mask its lack of creativity and vision with a consistent paying dividend. If the management is bad, it's still a bad investment, no matter how long the dividend has been paid.",
    origin: "ZT",
    date: "2020",
    tags: ["assets"],
    favorite: false
  },
  {
    id: "q107",
    quote: "Don't buy into promotional companies.",
    origin: "Philip A. Fisher, Common Stocks and Uncommon Profits",
    date: "2020",
    tags: ["assets"],
    favorite: false
  },
  {
    id: "q108",
    quote: "Don't ignore a good stock just because it is traded 'over the counter.'",
    origin: "Philip A. Fisher, Common Stocks and Uncommon Profits",
    date: "2020",
    tags: ["assets"],
    favorite: false
  },
  {
    id: "q109",
    quote: "Don't buy just because you like the 'tone' of the annual report.",
    origin: "Philip A. Fisher, Common Stocks and Uncommon Profits",
    date: "2020",
    tags: ["assets"],
    favorite: false
  },
  {
    id: "q110",
    quote: "Don't assume that the high price at which a stock may be selling in relation to earnings is necessarily an indication that further growth in those earnings has largely been already priced in.",
    origin: "Philip A. Fisher, Common Stocks and Uncommon Profits",
    date: "2020",
    tags: ["assets"],
    favorite: false
  },
  {
    id: "q111",
    quote: "Don't quibble over fractions and pennies.",
    origin: "Philip A. Fisher, Common Stocks and Uncommon Profits",
    date: "2020",
    tags: ["assets"],
    favorite: false
  },
  {
    id: "q112",
    quote: "Don't overstress diversification.",
    origin: "Philip A. Fisher, Common Stocks and Uncommon Profits",
    date: "2020",
    tags: ["assets"],
    favorite: false
  },
  {
    id: "q113",
    quote: "Don't be afraid to buy on a war scare.",
    origin: "Philip A. Fisher, Common Stocks and Uncommon Profits",
    date: "2020",
    tags: ["assets"],
    favorite: false
  },
  {
    id: "q114",
    quote: "Don't forget history doesn't predict the future, that's illogical.",
    origin: "Philip A. Fisher, Common Stocks and Uncommon Profits",
    date: "2020",
    tags: ["assets"],
    favorite: false
  },
  {
    id: "q115",
    quote: "Don't forget to consider time as well as price in buying a true growth stock.",
    origin: "Philip A. Fisher, Common Stocks and Uncommon Profits",
    date: "2020",
    tags: ["assets"],
    favorite: false
  },
  {
    id: "q116",
    quote: "Don't follow the crowd.",
    origin: "Philip A. Fisher, Common Stocks and Uncommon Profits",
    date: "2020",
    tags: ["assets"],
    favorite: false
  },
  {
    id: "q117",
    quote: "The company must recognize that the world in which it is operating is changing at an ever-increasing rate.",
    origin: "Philip A. Fisher, Conservative Investors Sleep Well",
    date: "2020",
    tags: ["assets","business"],
    favorite: false
  },
  {
    id: "q118",
    quote: "There must be a conscious and continuous effort to make sure their company is a good place to work, at all levels.",
    origin: "Philip A. Fisher, Conservative Investors Sleep Well",
    date: "2020",
    tags: ["assets","business"],
    favorite: false
  },
  {
    id: "q119",
    quote: "Treat customers like you would if you were a small startup business.",
    origin: "Philip A. Fisher, Conservative Investors Sleep Well",
    date: "2020",
    tags: ["assets","business"],
    favorite: false
  },
  {
    id: "q120",
    quote: "Ask yourself, 'What can this particular company do that others would not be able to do quite as well?'",
    origin: "Philip A. Fisher, Conservative Investors Sleep Well",
    date: "2020",
    tags: ["assets","business"],
    favorite: false
  },
  {
    id: "q121",
    quote: "If the fundamentals are genuinely strong, these companies will in time increase earnings not only enough to justify present prices but to justify considerably higher prices.",
    origin: "Philip A. Fisher, Conservative Investors Sleep Well",
    date: "2020",
    tags: ["assets"],
    favorite: false
  },
  {
    id: "q122",
    quote: "All the correct reasoning in the world is of no benefit in stock investment unless it is turned into specific action.",
    origin: "Philip A. Fisher, Developing an Investment Philosophy",
    date: "2020",
    tags: ["assets"],
    favorite: false
  },
  {
    id: "q123",
    quote: "To a CEO: What do you consider to be the most important long-range problem facing your company?",
    origin: "Philip A. Fisher, Developing an Investment Philosophy",
    date: "2020",
    tags: ["assets","business"],
    favorite: false
  },
  {
    id: "q124",
    quote: "Never promote someone who hasn't made some bad mistakes. If you do, you are promoting someone who has NEVER done anything.",
    origin: "Dr. Herbert Dow",
    date: "2020",
    tags: ["assets","business","mindset"],
    favorite: true
  },
  {
    id: "q125",
    quote: "If you can't do something better than others are doing it, don't do it at all.",
    origin: "Dr. Herbert Dow",
    date: "2020",
    tags: ["assets","business","mindset"],
    favorite: false
  },
  {
    id: "q126",
    quote: "Don't grow complacent on past gains. Continue to build upon your skills and tend to the sheep at hand.",
    origin: "Philip A. Fisher, Developing an Investment Philosophy",
    date: "2020",
    tags: ["assets"],
    favorite: false
  },
  {
    id: "q127",
    quote: "A profit should never be taken just for the satisfaction of taking it.",
    origin: "Philip A. Fisher, Developing an Investment Philosophy",
    date: "2020",
    tags: ["assets","business"],
    favorite: false
  },
  {
    id: "q128",
    quote: "When faced with defeat the easiest and most logical thing to do is to quit. That is exactly what the majority of people do.",
    origin: "Napoleon Hill, Think and Grow Rich",
    date: "2020",
    tags: ["mindset"],
    favorite: false
  },
  {
    id: "q129",
    quote: "Failure comes to those who indifferently allow themselves to become failure conscious.",
    origin: "Napoleon Hill, Think and Grow Rich",
    date: "2020",
    tags: ["mindset"],
    favorite: true
  },
  {
    id: "q130",
    quote: "I will burn all bridges behind me, and stake my entire future on my ability to get what I want.\nHe left himself no possible way to retreat. He had to win or perish.",
    origin: "Napoleon Hill, Think and Grow Rich",
    date: "2020",
    tags: ["mindset"],
    favorite: false
  },
  {
    id: "q131",
    quote: "Put yourself out there and make a point to get what you want. Be willing to give up EVERYTHING to get it.",
    origin: "Napoleon Hill, Think and Grow Rich",
    date: "2020",
    tags: ["mindset"],
    favorite: false
  },
  {
    id: "q132",
    quote: "Teaching Financial Literacy: 1) Reduce FRICTION. 2) Load as much FUEL as possible.\nFriction: Don't give people a 'no-action' option; where is there friction that is slowing down the act we want?\nFuel: What is their biggest source of motivation? Make these invisible systems visible.",
    origin: "Dan Ariely, Chief Behavioral Officer for Lemonade",
    date: "2020",
    tags: ["learning","mindset"],
    favorite: false
  },
  {
    id: "q133",
    quote: "Knowledge will not attract money unless it is organized and intelligently directed through practical plans of action to the definite end of accumulation of money.",
    origin: "Napoleon Hill, Think and Grow Rich",
    date: "2020",
    tags: ["learning","mindset"],
    favorite: false
  },
  {
    id: "q134",
    quote: "Knowledge =/= Power. It equates to potential power. It becomes power when it is organized into a definite plan.",
    origin: "Napoleon Hill, Think and Grow Rich",
    date: "2020",
    tags: ["learning","mindset"],
    favorite: false
  },
  {
    id: "q135",
    quote: "Reasoning by analogy or comparison is just wrong. Down to a first principles level it just doesn't hold up, just like the past doesn't project the future. Don't miss out on an opportunity that could change the world because you are too busy trying to find what it is similar to.",
    origin: "Elon Musk",
    date: "2020",
    tags: ["learning","mindset","business"],
    favorite: true
  },
  {
    id: "q136",
    quote: "Roadways we drive on are based on a 'passive optical' experience; being able to read road signs and curves at various distances. So the way to solve autonomous driving isn't by INPUTTING all road speeds, signs, etc. It is by solving the problem of AI learning on passive optical vision as a human would.",
    origin: "Elon Musk",
    date: "2020",
    tags: ["learning","mindset","business"],
    favorite: true
  },
  {
    id: "q137",
    quote: "The six basic fears:\nPoverty, Criticism, Ill Health, Loss of Love of Someone, Old Age, Death",
    origin: "Napoleon Hill, Think and Grow Rich",
    date: "2020",
    tags: ["mindset"],
    favorite: false
  },
  {
    id: "q138",
    quote: "Fears are nothing more than states of mind.\nYour state of mind is subject to control and direction of the body and mind.",
    origin: "Napoleon Hill, Think and Grow Rich",
    date: "2020",
    tags: ["mindset"],
    favorite: false
  },
  {
    id: "q139",
    quote: "Criticism is given out too lightly; it is evil, destructive, hurtful, and unnecessary in most instances. It will plant fear and resentment in the human heart but it will not build love or affection.",
    origin: "Napoleon Hill, Think and Grow Rich",
    date: "2020",
    tags: ["mindset"],
    favorite: false
  },
  {
    id: "q140",
    quote: "An unsettled mind is helpless. Indecision makes an unsettled mind.",
    origin: "Napoleon Hill, Think and Grow Rich",
    date: "2020",
    tags: ["mindset"],
    favorite: false
  },
  {
    id: "q141",
    quote: "Self-analysis Test Questions:\nI am too sarcastic in my conversations, this is from the urge of seeking attention and is unacceptable. This criticism is hurtful whether it be sarcastic or not.",
    origin: "Napoleon Hill, Think and Grow Rich",
    date: "2020",
    tags: ["mindset"],
    favorite: false
  },
  {
    id: "q142",
    quote: "Self-analysis Test Questions:\nI am gaining self-confidence as I grow older and look to continue this growth as I age. I have come a long way but there is still much more to be gained.",
    origin: "Napoleon Hill, Think and Grow Rich",
    date: "2020",
    tags: ["mindset"],
    favorite: false
  },
  {
    id: "q143",
    quote: "Self-analysis Test Questions:\nI learn from all my mistakes, they happened for a reason.",
    origin: "Napoleon Hill, Think and Grow Rich",
    date: "2020",
    tags: ["mindset"],
    favorite: false
  },
  {
    id: "q144",
    quote: "Self-analysis Test Questions:\nI value the privilege of controlling my own thoughts more than material possessions.",
    origin: "Napoleon Hill, Think and Grow Rich",
    date: "2020",
    tags: ["mindset"],
    favorite: false
  },
  {
    id: "q145",
    quote: "Self-analysis Test Questions:\nBeing interrupted is the one habit that people do that annoys me the most. It is because I won't be heard in my full entirety, not just some of what I have to say.",
    origin: "Napoleon Hill, Think and Grow Rich",
    date: "2020",
    tags: ["mindset"],
    favorite: false
  },
  {
    id: "q146",
    quote: "Most of the ugliness I saw in others was but a reflection of my own nature.",
    origin: "Napoleon Hill, Think and Grow Rich",
    date: "2020",
    tags: ["mindset"],
    favorite: false
  },
  {
    id: "q147",
    quote: "Of course it's easier to copy a model than to make something new. Doing what we already know how to do takes the world from 1 to n, adding more of something familiar. But every time we create something new, we go from 0 to 1! The act of creation is singular, as is the moment of creation, and the result is something fresh and strange.",
    origin: "Peter Thiel, Zero to One",
    date: "2020",
    tags: ["mindset","learning","business"],
    favorite: false
  },
  {
    id: "q148",
    quote: "The division of our world into 'developed' and 'developing' nations implies the 'developed' world has already achieved the achievable, and poorer nations just need to catch up.",
    origin: "Peter Thiel, Zero to One",
    date: "2020",
    tags: ["mindset","learning","business"],
    favorite: false
  },
  {
    id: "q149",
    quote: "In a world of scarce resources, globalization without new technology is unsustainable!",
    origin: "Peter Thiel, Zero to One",
    date: "2020",
    tags: ["mindset","business"],
    favorite: false
  },
  {
    id: "q150",
    quote: "Bureaucratic hierarchies move slowly, and entrenched interests shy away from risk.",
    origin: "Peter Thiel, Zero to One",
    date: "2020",
    tags: ["business"],
    favorite: false
  },
  {
    id: "q151",
    quote: "The first step to thinking clearly is to question what we think we know about the past.",
    origin: "Peter Thiel, Zero to One",
    date: "2020",
    tags: ["business"],
    favorite: false
  },
  {
    id: "q152",
    quote: "Perfect Competition:\nEvery firm in a competitive market is undifferentiated and sells the same homogeneous products.",
    origin: "Peter Thiel, Zero to One",
    date: "2020",
    tags: ["business"],
    favorite: false
  },
  {
    id: "q153",
    quote: "Monopoly:\nOne company is so good at what it does that no other firm can offer a close substitute.",
    origin: "Peter Thiel, Zero to One",
    date: "2020",
    tags: ["business"],
    favorite: false
  },
  {
    id: "q154",
    quote: "If you want to create and capture lasting value, don't build an undifferentiated commodity business.",
    origin: "Peter Thiel, Zero to One",
    date: "2020",
    tags: ["business"],
    favorite: false
  },
  {
    id: "q155",
    quote: "More times than not the monopoly will treat its workers better due to the control in pricing of their goods, not having cut every corner to make ends meet. In the competitive market the companies must be ruthless. Monopolies can afford to think about things other than money.",
    origin: "Peter Thiel, Zero to One",
    date: "2020",
    tags: ["business"],
    favorite: false
  },
  {
    id: "q156",
    quote: "Monopolies deserve their bad reputation - but only in a world where nothing changes.",
    origin: "Peter Thiel, Zero to One",
    date: "2020",
    tags: ["business"],
    favorite: false
  },
  {
    id: "q157",
    quote: "If the government would have let the oil and gas industries stay as monopolies would we have had more advancements to remove the NEED of those fossil fuels?",
    origin: "ZT",
    date: "2020",
    tags: ["business","theory"],
    favorite: true
  },
  {
    id: "q158",
    quote: "Competition = allegedly necessary, supposedly valiant, but ultimately destructive.",
    origin: "Peter Thiel, Zero to One",
    date: "2020",
    tags: ["business"],
    favorite: false
  },
  {
    id: "q159",
    quote: "An imitator is a loser. Sooner or later they will lose.",
    origin: "Peter Thiel, Zero to One",
    date: "2020",
    tags: ["business"],
    favorite: false
  },
  {
    id: "q160",
    quote: "Winning is better than losing, but everybody loses when the war isn't one worth fighting.",
    origin: "Peter Thiel, Zero to One",
    date: "2020",
    tags: ["business","mindset"],
    favorite: false
  },
  {
    id: "q161",
    quote: "The value of a business today is the sum of all the money it will make in the future.",
    origin: "Peter Thiel, Zero to One",
    date: "2020",
    tags: ["business","investing"],
    favorite: false
  },
  {
    id: "q162",
    quote: "Characteristics of a Monopoly\n1) Proprietary Technology: Must be 10 times better than its closest substitute, an order of magnitude.",
    origin: "Peter Thiel, Zero to One",
    date: "2020",
    tags: ["business"],
    favorite: false
  },
  {
    id: "q163",
    quote: "Characteristics of a Monopoly\n2) Network Effects: Make a product more useful as people use it.",
    origin: "Peter Thiel, Zero to One",
    date: "2020",
    tags: ["business"],
    favorite: false
  },
  {
    id: "q164",
    quote: "Characteristics of a Monopoly\n3) Economies of Scale: Fixed cost of creating but spread out over sales. Don't be limited by your service or number of workers.",
    origin: "Peter Thiel, Zero to One",
    date: "2020",
    tags: ["business"],
    favorite: true
  },
  {
    id: "q165",
    quote: "Characteristics of a Monopoly\n4) Branding: Monopoly built solely on its own brand.",
    origin: "Peter Thiel, Zero to One",
    date: "2020",
    tags: ["business"],
    favorite: false
  },
  {
    id: "q166",
    quote: "Where can you create or capture ALPHA from the market?",
    origin: "UNKNOWN",
    date: "2020",
    tags: ["business","mindset"],
    favorite: false
  },
  {
    id: "q167",
    quote: "First dominate a specific niche, and then scale to adjacent markets.",
    origin: "Peter Thiel, Zero to One",
    date: "2020",
    tags: ["business"],
    favorite: false
  },
  {
    id: "q168",
    quote: "A business with a good definite plan will always be underrated in a world where people see the future as random.",
    origin: "Peter Thiel, Zero to One",
    date: "2020",
    tags: ["business"],
    favorite: false
  },
  {
    id: "q169",
    quote: "ALL OF CHAPTER 7.",
    origin: "Peter Thiel, Zero to One",
    date: "2020",
    tags: ["business"],
    favorite: false
  },
  {
    id: "q170",
    quote: "A company must try to disrupt itself, otherwise another company will come along and do it.",
    origin: "ZT",
    date: "2020",
    tags: ["mindset"],
    favorite: false
  },
  {
    id: "q171",
    quote: "Great companies have secrets: specific reasons for success that other people don't see.",
    origin: "Peter Thiel, Zero to One",
    date: "2020",
    tags: ["business"],
    favorite: false
  },
  {
    id: "q172",
    quote: "The Engineering Question:\nBreakthrough technology instead of incremental improvement?",
    origin: "Peter Thiel, Zero to One",
    date: "2020",
    tags: ["business"],
    favorite: false
  },
  {
    id: "q173",
    quote: "The Timing Question:\nIs now the right time to start?",
    origin: "Peter Thiel, Zero to One",
    date: "2020",
    tags: ["business"],
    favorite: false
  },
  {
    id: "q174",
    quote: "The Monopoly Question:\nAre you starting with a big share of a small market?",
    origin: "Peter Thiel, Zero to One",
    date: "2020",
    tags: ["business"],
    favorite: false
  },
  {
    id: "q175",
    quote: "The People Question:\nDo you have the right team?",
    origin: "Peter Thiel, Zero to One",
    date: "2020",
    tags: ["business"],
    favorite: false
  },
  {
    id: "q176",
    quote: "The Distribution Question:\nDo you have a way to not just create but deliver your product?",
    origin: "Peter Thiel, Zero to One",
    date: "2020",
    tags: ["business"],
    favorite: false
  },
  {
    id: "q177",
    quote: "The Durability Question:\nWill your market position be defensible 10 and 20 years into the future?",
    origin: "Peter Thiel, Zero to One",
    date: "2020",
    tags: ["business"],
    favorite: false
  },
  {
    id: "q178",
    quote: "The Secret Question:\nHave you identified a unique opportunity that others don't see?",
    origin: "Peter Thiel, Zero to One",
    date: "2020",
    tags: ["business"],
    favorite: false
  },
  {
    id: "q179",
    quote: "The question is, is the company using/supporting sustaining technologies or disruptive technologies?",
    origin: "Clayton M. Christensen, The Innovator's Dilemma",
    date: "2020",
    tags: ["business"],
    favorite: false
  },
  {
    id: "q180",
    quote: "Sustaining Technology Changes\nSustained or reinforced established trajectories of product performance improvement.",
    origin: "Clayton M. Christensen, The Innovator's Dilemma",
    date: "2020",
    tags: ["business"],
    favorite: false
  },
  {
    id: "q181",
    quote: "The downfall of a great company:\nClearly, they were technologically capable of producing _________. Their failure resulted from delay in making the strategic commitment to enter the emerging market...",
    origin: "Clayton M. Christensen, The Innovator's Dilemma",
    date: "2020",
    tags: ["business"],
    favorite: false
  },
  {
    id: "q182",
    quote: "Sustaining technologies fail, and the businesses that use them, because the ~new~ or ~niche~ disruptive technologies don't benefit their CURRENT value network.",
    origin: "Clayton M. Christensen, The Innovator's Dilemma",
    date: "2020",
    tags: ["business"],
    favorite: false
  },
  {
    id: "q183",
    quote: "Sound managerial decisions are at the very root of their impending fall from industry leadership.",
    origin: "Clayton M. Christensen, The Innovator's Dilemma",
    date: "2020",
    tags: ["business"],
    favorite: false
  },
  {
    id: "q184",
    quote: "Buying Hierarchy:\n1) Functionality - only product in the market\n2) Reliability - two or more products, so the best\n3) Convenience - most convenient to deal with\n4) Price - last phase before the next performance oversupply",
    origin: "Clayton M. Christensen, The Innovator's Dilemma",
    date: "2020",
    tags: ["business"],
    favorite: false
  },
  {
    id: "q185",
    quote: "Questions to ask when faced with a disruptive technological change:\nHow can we know if a technology is disruptive?\nGraph the trajectories of performance improvement demanded in the market vs. performance improvement supplied.",
    origin: "Clayton M. Christensen, The Innovator's Dilemma",
    date: "2020",
    tags: ["business"],
    favorite: false
  },
  {
    id: "q186",
    quote: "Questions to ask when faced with a disruptive technological change:\nWhere is the market for _____?\nAcknowledge it can't be used in mainstream right now/immediately. It's not in an established market.",
    origin: "Clayton M. Christensen, The Innovator's Dilemma",
    date: "2020",
    tags: ["business"],
    favorite: false
  },
  {
    id: "q187",
    quote: "Questions to ask when faced with a disruptive technological change:\nWhat should be our product, technology, and disruption strategies?\nLooking to produce a performance oversupply.",
    origin: "Clayton M. Christensen, The Innovator's Dilemma",
    date: "2020",
    tags: ["business"],
    favorite: false
  },
  {
    id: "q188",
    quote: "Questions to ask when faced with a disruptive technological change:\nWhat organization best serves disruptive innovations?\nCreate a subdivision that is independently focused on that product/value network.",
    origin: "Clayton M. Christensen, The Innovator's Dilemma",
    date: "2020",
    tags: ["business"],
    favorite: false
  },
  {
    id: "q189",
    quote: "Management must submit to the stigma of a weaker short-term bottom line when TRUE growth opportunities are available.",
    origin: "Philip A. Fisher, Conservative Investors Sleep Well",
    date: "2020",
    tags: ["assets","business"],
    favorite: false
  },
  {
    id: "q190",
    quote: "Disruptive technology should be framed as a marketing challenge, not a technological one.",
    origin: "Clayton M. Christensen, The Innovator's Dilemma",
    date: "2020",
    tags: ["business","mindset"],
    favorite: false
  },
  {
    id: "q191",
    quote: "Characteristics of a Disruptive Technology:\nThey are simpler and cheaper and lower performing.\nThey generally promise lower margins, not higher profits.\nMost profitable subset of customers for a leading firm generally can't use and don't want them.\nThey are first commercialized in emerging or insignificant markets.",
    origin: "Clayton M. Christensen, The Innovator's Dilemma",
    date: "2020",
    tags: ["business"],
    favorite: false
  },
  {
    id: "q192",
    quote: "I am not what has happened to me, I am what I choose to become.",
    origin: "Jerry Colonna, Reboot",
    date: "2020",
    tags: ["mindset"],
    favorite: true
  },
  {
    id: "q193",
    quote: "We forge our TRUEST IDENTITY by putting our heads into the mouths of the scariest demons, the realities of our lives. Only by facing these can we transform the energy that is the source of our aggression/confusion/struggle.",
    origin: "Jerry Colonna, Reboot",
    date: "2020",
    tags: ["mindset"],
    favorite: false
  },
  {
    id: "q194",
    quote: "What are you not saying that needs to be said?",
    origin: "Jerry Colonna, Reboot",
    date: "2020",
    tags: ["mindset"],
    favorite: false
  },
  {
    id: "q195",
    quote: "Have courage to be still in the face of uncertainty.",
    origin: "Jerry Colonna, Reboot",
    date: "2020",
    tags: ["mindset"],
    favorite: false
  },
  {
    id: "q196",
    quote: "Remembering Who YOU Are\nChapter 4",
    origin: "Jerry Colonna, Reboot",
    date: "2020",
    tags: ["mindset"],
    favorite: false
  },
  {
    id: "q197",
    quote: "If there's an outsized reaction - negative or positive - chances are you're operating from your shadow.",
    origin: "Jerry Colonna, Reboot",
    date: "2020",
    tags: ["mindset"],
    favorite: false
  },
  {
    id: "q198",
    quote: "We might maintain structures not in our best interest because they serve this sort of larger wish for love, safety, and belonging.",
    origin: "Jerry Colonna, Reboot",
    date: "2020",
    tags: ["mindset"],
    favorite: false
  },
  {
    id: "q199",
    quote: "Retrieve the Treasure:\nWhat am I not saying that needs to be said?\nWhat am I saying that is not being heard?\nWhat is being said that I am not hearing?",
    origin: "Jerry Colonna, Reboot",
    date: "2020",
    tags: ["mindset"],
    favorite: false
  },
  {
    id: "q200",
    quote: "The greatest gifts of leadership are its challenge to remember who we are and the opportunity to become the grown-ups we were meant to be.",
    origin: "Jerry Colonna, Reboot",
    date: "2020",
    tags: ["mindset"],
    favorite: false
  },
  {
    id: "q201",
    quote: "Most people don't know what they want unless they see it in context. Everything is relative, and that's the point.",
    origin: "Dan Ariely, Predictably Irrational",
    date: "2021",
    tags: ["psychology"],
    favorite: false
  },
  {
    id: "q202",
    quote: "Sometimes we want our decisions to have a rational veneer when, in fact, they stem from a gut feeling - what we crave deep down.",
    origin: "Dan Ariely, Predictably Irrational",
    date: "2021",
    tags: ["psychology"],
    favorite: false
  },
  {
    id: "q203",
    quote: "Most transactions have an upside and a downside, but when something is 'FREE!' we forget the downside... Humans are intrinsically afraid of loss, and the real allure of 'FREE!' is tied to this fear.",
    origin: "Dan Ariely, Predictably Irrational",
    date: "2021",
    tags: ["psychology"],
    favorite: false
  },
  {
    id: "q204",
    quote: "When money was mentioned, people used market norms and found the offer lacking, relative to their market salary. When no money was mentioned they used social norms and were willing to volunteer their time. A gift, even if equal to the value of the dollar amount you would give, will work vastly better.",
    origin: "Dan Ariely, Predictably Irrational",
    date: "2021",
    tags: ["psychology"],
    favorite: false
  },
  {
    id: "q205",
    quote: "Global. Geographic. Network Flywheel.",
    origin: "ZT",
    date: "2021",
    tags: ["psychology","money"],
    favorite: false
  },
  {
    id: "q206",
    quote: "Three Quirks of Human Nature (Ownership)\nWe fall in love with what we already have.\nWe focus on what we may lose, rather than what we may gain.\nWe assume other people will see the transaction from our perspective.",
    origin: "Dan Ariely, Predictably Irrational",
    date: "2021",
    tags: ["psychology"],
    favorite: false
  },
  {
    id: "q207",
    quote: "Try to view all transactions as if you were a non-owner, putting some distance between myself and the item of interest.",
    origin: "Dan Ariely, Predictably Irrational",
    date: "2021",
    tags: ["psychology"],
    favorite: false
  },
  {
    id: "q208",
    quote: "Take into account the consequences of not deciding.",
    origin: "Dan Ariely, Predictably Irrational",
    date: "2021",
    tags: ["psychology"],
    favorite: false
  },
  {
    id: "q209",
    quote: "The happiest people in the world are the people most comfortable with uncertainty.",
    origin: "ZT",
    date: "2021",
    tags: ["mindset"],
    favorite: false
  },
  {
    id: "q210",
    quote: "When the medium of exchange is nonmonetary, our ability to rationalize cheating and/or stealing increases by leaps and bounds. These nonmonetary circumstances let us bypass our conscience and freely explore the benefits of dishonesty.",
    origin: "Dan Ariely, Predictably Irrational",
    date: "2021",
    tags: ["psychology"],
    favorite: false
  },
  {
    id: "q211",
    quote: "Think how hard physics would be if particles could think.",
    origin: "Dan Ariely, Predictably Irrational",
    date: "2021",
    tags: ["psychology"],
    favorite: false
  },
  {
    id: "q212",
    quote: "I think I want to do behavioral economics for the rest of my life. Combining my analytical thinking with my curiosity for why people do the things they do.",
    origin: "ZT",
    date: "2021",
    tags: ["psychology","career"],
    favorite: true
  },
  {
    id: "q213",
    quote: "I found the road to wealth when I decided that a part of all I earned was mine to keep.",
    origin: "George S. Clason, The Richest Man in Babylon",
    date: "2021",
    tags: ["mindset"],
    favorite: false
  },
  {
    id: "q214",
    quote: "To attract good luck, it is necessary to take advantage of opportunities.",
    origin: "George S. Clason, The Richest Man in Babylon",
    date: "2021",
    tags: ["mindset"],
    favorite: false
  },
  {
    id: "q215",
    quote: "A super intelligent AI will be the last and greatest invention of the human race. Making machines extremely good at one task is one thing, but programming them to do the things a human does 'without thinking' is much harder.\n-Common Sense\n-Natural Language Understanding",
    origin: "ZT",
    date: "2021",
    tags: ["psychology"],
    favorite: false
  },
  {
    id: "q216",
    quote: "Human-level Machine Intelligence (HLMI): one that can carry out most human professions at least as well as a typical human\nMy Predictions:\n10% Chance : 2025\n50% Chance : 2038\n90% Chance : 2075",
    origin: "ZT",
    date: "2021",
    tags: ["technology"],
    favorite: false
  },
  {
    id: "q217",
    quote: "Superintelligence - any intellect that greatly exceeds the cognitive performance of humans in virtually all domains of interest.",
    origin: "Nick Bostrom, Superintelligence",
    date: "2021",
    tags: ["technology"],
    favorite: false
  },
  {
    id: "q218",
    quote: "Three Forms of Superintelligence:\n1) SPEED - A system that can do all that a human intellect can do, but much faster. 'much' = orders of magnitude faster.",
    origin: "Nick Bostrom, Superintelligence",
    date: "2021",
    tags: ["technology"],
    favorite: false
  },
  {
    id: "q219",
    quote: "Three Forms of Superintelligence:\n2) COLLECTIVE - A system composed of a large number of smaller intellects such that the system's overall performance across many very general domains vastly outstrips that of any current cognitive system.",
    origin: "Nick Bostrom, Superintelligence",
    date: "2021",
    tags: ["technology"],
    favorite: false
  },
  {
    id: "q220",
    quote: "Three Forms of Superintelligence:\n3) QUALITY - A system that is at least as fast as a human mind and vastly qualitatively smarter.",
    origin: "Nick Bostrom, Superintelligence",
    date: "2021",
    tags: ["technology"],
    favorite: false
  },
  {
    id: "q221",
    quote: "Rate of change in intelligence =\nOptimization Power/Recalcitrance.",
    origin: "Nick Bostrom, Superintelligence",
    date: "2021",
    tags: ["technology"],
    favorite: false
  },
  {
    id: "q222",
    quote: "Wireheading - artificial stimulation of the brain to experience pleasure, through direct stimulation of an individual's brain reward or pleasure center. Also, any kind of method that produces 'counterfeit utility' by producing a good feeling, but that fails to realize what we value.",
    origin: "Nick Bostrom, Superintelligence",
    date: "2021",
    tags: ["technology"],
    favorite: false
  },
  {
    id: "q223",
    quote: "Wireheading could be caused from using reward systems in parenting... causing kids to value the wrong things just to achieve the 'pleasure' response.",
    origin: "ZT",
    date: "2021",
    tags: ["technology","parenting"],
    favorite: false
  },
  {
    id: "q224",
    quote: "If we know how to solve the value-loading problem, how do we decide what values should be loaded? What would we want a superintelligence to want?",
    origin: "Nick Bostrom, Superintelligence",
    date: "2021",
    tags: ["technology"],
    favorite: false
  },
  {
    id: "q225",
    quote: "We want to focus on problems that are not only important but urgent in the sense that their solutions are needed prior to the intelligence explosion.",
    origin: "Nick Bostrom, Superintelligence",
    date: "2021",
    tags: ["technology"],
    favorite: false
  },
  {
    id: "q226",
    quote: "Strategic Analysis - 'crucial consideration'\nLook for ideas/arguments with the potential to change our views.",
    origin: "Nick Bostrom, Superintelligence",
    date: "2021",
    tags: ["technology"],
    favorite: false
  },
  {
    id: "q227",
    quote: "Capacity Building - 'building a strong base that can be added upon rapidly from multiple sources'\nFind people who are willing to completely restart when a new, more effective/safer method is discovered.",
    origin: "Nick Bostrom, Superintelligence",
    date: "2021",
    tags: ["technology","mindset"],
    favorite: false
  },
  {
    id: "q228",
    quote: "'That won't work in the real world.'\nWell, the real world sounds awful, it's filled with pessimistic people who assume society isn't ready for a capable change.",
    origin: "Jason Fried & David Hansson, Rework",
    date: "2021",
    tags: ["mindset"],
    favorite: false
  },
  {
    id: "q229",
    quote: "A workaholic is not a hero, a hero is already home because they figured out a faster way to get things done.",
    origin: "Jason Fried & David Hansson, Rework",
    date: "2021",
    tags: ["mindset"],
    favorite: false
  },
  {
    id: "q230",
    quote: "Build half a product, not a half-assed product.",
    origin: "Jason Fried & David Hansson, Rework",
    date: "2021",
    tags: ["mindset","business"],
    favorite: false
  },
  {
    id: "q231",
    quote: "Focus on what won't change.",
    origin: "Jason Fried & David Hansson, Rework",
    date: "2021",
    tags: ["mindset"],
    favorite: true
  },
  {
    id: "q232",
    quote: "Reasons to Quit:\nWhy are you doing this?\nWhat problem are you solving?\nIs this actually useful?\nAre you adding value?\nWill this change behavior?\nIs there an easier way?\nWhat could you be doing instead?\nIs it really worth it?",
    origin: "Jason Fried & David Hansson, Rework",
    date: "2021",
    tags: ["mindset"],
    favorite: false
  },
  {
    id: "q233",
    quote: "If there's a request that you keep forgetting, that's a sign that it isn't very important. The really important stuff doesn't go away.",
    origin: "Jason Fried & David Hansson, Rework",
    date: "2021",
    tags: ["mindset","business"],
    favorite: false
  },
  {
    id: "q234",
    quote: "Don't be afraid to give a little away for free. Be confident in what you're offering, and know people will come back for more.",
    origin: "Jason Fried & David Hansson, Rework",
    date: "2021",
    tags: ["mindset","business"],
    favorite: false
  },
  {
    id: "q235",
    quote: "Failing to trust employees can be awfully expensive.",
    origin: "Jason Fried & David Hansson, Rework",
    date: "2021",
    tags: ["business"],
    favorite: false
  },
  {
    id: "q236",
    quote: "Sound like You:\nThink about one person and write for them. Writing for a mob leads to generalizations and missing the mark.",
    origin: "Jason Fried & David Hansson, Rework",
    date: "2021",
    tags: ["writing"],
    favorite: false
  },
  {
    id: "q237",
    quote: "Inspiration is a magical thing, a productivity multiplier, a motivator. Inspiration is a now thing. If it grabs you, grab it right back and put it to work.",
    origin: "Jason Fried & David Hansson, Rework",
    date: "2021",
    tags: ["mindset","business"],
    favorite: true
  },
  {
    id: "q238",
    quote: "Before we build a better mousetrap, we need to find out if there are any mice out there.",
    origin: "Mac Anderson & Tom Feltenstein, Change is Good... You Go First",
    date: "2021",
    tags: ["mindset","business"],
    favorite: false
  },
  {
    id: "q239",
    quote: "Focus on the critical few, not the significant many.",
    origin: "Mac Anderson & Tom Feltenstein, Change is Good... You Go First",
    date: "2021",
    tags: ["mindset","business"],
    favorite: false
  },
  {
    id: "q240",
    quote: "I always wondered why somebody didn't do something about that. Then I realized I was somebody.",
    origin: "Lily Tomlin",
    date: "2021",
    tags: ["mindset"],
    favorite: false
  },
  {
    id: "q241",
    quote: "Trouble follows when we treat life decisions as if they were chess decisions. Life is like poker. Poker is a game of incomplete information.",
    origin: "Annie Duke, Thinking in Bets",
    date: "2021",
    tags: ["mindset"],
    favorite: false
  },
  {
    id: "q242",
    quote: "Thoroughly conscious ignorance is the prelude to every real advancement in science.",
    origin: "Annie Duke, Thinking in Bets",
    date: "2021",
    tags: ["mindset"],
    favorite: false
  },
  {
    id: "q243",
    quote: "All decisions are bets.",
    origin: "Annie Duke, Thinking in Bets",
    date: "2021",
    tags: ["mindset"],
    favorite: false
  },
  {
    id: "q244",
    quote: "Declaring our uncertainty in our beliefs to others makes us more credible communicators and invites people to be our collaborators.",
    origin: "Annie Duke, Thinking in Bets",
    date: "2021",
    tags: ["mindset","business"],
    favorite: false
  },
  {
    id: "q245",
    quote: "The systematic errors in the way we field the outcomes of our peers comes at a real cost. We lose compassion for others.",
    origin: "Annie Duke, Thinking in Bets",
    date: "2021",
    tags: ["mindset"],
    favorite: false
  },
  {
    id: "q246",
    quote: "Thinking in bets is a smart way to start building habits that achieve our long-term goals. It triggers a more open-minded exploration of alternative hypotheses, of reasons supporting conclusions 'opposite' to the routine of self-serving bias.",
    origin: "Annie Duke, Thinking in Bets",
    date: "2021",
    tags: ["mindset"],
    favorite: false
  },
  {
    id: "q247",
    quote: "There are some situations where people aren't seeking the truth.",
    origin: "Annie Duke, Thinking in Bets",
    date: "2021",
    tags: ["mindset"],
    favorite: true
  },
  {
    id: "q248",
    quote: "Perfect Group Construction:\nA focus on accuracy, objectivity, and truthseeking\nAccountability\nOpenness to a diversity of ideas",
    origin: "Annie Duke, Thinking in Bets",
    date: "2021",
    tags: ["mindset"],
    favorite: false
  },
  {
    id: "q249",
    quote: "We are more likely to make choices consistent with our long-term goals when we can get out of the moment and engage our past- and future-selves.",
    origin: "Annie Duke, Thinking in Bets",
    date: "2021",
    tags: ["mindset"],
    favorite: false
  },
  {
    id: "q250",
    quote: "Imagining a successful future and backcasting from there is a useful exercise.",
    origin: "Annie Duke, Thinking in Bets",
    date: "2021",
    tags: ["mindset"],
    favorite: false
  },
  {
    id: "q251",
    quote: "Life, like poker, is one long game, and there are going to be a lot of losses, even after making the best bets.",
    origin: "Annie Duke, Thinking in Bets",
    date: "2021",
    tags: ["mindset"],
    favorite: false
  },
  {
    id: "q252",
    quote: "The 'Common Enemy' Tool: Members work together when they face an opponent, although they otherwise have little in common.",
    origin: "Stuart Diamond, Getting More",
    date: "2021",
    tags: ["teamwork"],
    favorite: false
  },
  {
    id: "q253",
    quote: "Negotiation is the process of meeting your goals when dealing with another person:\n1. Forcing people to do what you want them to do.\n2. Getting people to think what you want them to think.\n3. Getting people to perceive what you want them to perceive.\n4. Getting people to feel what you want them to feel.",
    origin: "Stuart Diamond, Getting More",
    date: "2021",
    tags: ["negotiation"],
    favorite: false
  },
  {
    id: "q254",
    quote: "Goals:\nYou negotiate to meet goals. Are my actions meeting my goals?",
    origin: "Stuart Diamond, Getting More",
    date: "2021",
    tags: ["negotiation"],
    favorite: false
  },
  {
    id: "q255",
    quote: "You:\nYour attitude, credibility, transparency\nBe a problem-solving negotiator\nBe in a good mood\nBe 'straight'\nAsk for criticism",
    origin: "Stuart Diamond, Getting More",
    date: "2021",
    tags: ["negotiation"],
    favorite: false
  },
  {
    id: "q256",
    quote: "Small Steps:\nDon't be greedy\nIf you can increase your success rate by even a few percent in your negotiations with others, you will be fabulously more successful.",
    origin: "Stuart Diamond, Getting More",
    date: "2021",
    tags: ["negotiation"],
    favorite: false
  },
  {
    id: "q257",
    quote: "Everything is Situational:\n1. What are my goals?\n2. Who are 'they'?\n3. What will it take to persuade them?",
    origin: "Stuart Diamond, Getting More",
    date: "2021",
    tags: ["negotiation"],
    favorite: false
  },
  {
    id: "q258",
    quote: "The negotiation process is 55% People, 37% Process, 8% Substance",
    origin: "Stuart Diamond, Getting More",
    date: "2021",
    tags: ["negotiation"],
    favorite: false
  },
  {
    id: "q259",
    quote: "Making a personal connection means you have to focus on other people, not just yourself, bringing them into a conversation with you.",
    origin: "Stuart Diamond, Getting More",
    date: "2021",
    tags: ["negotiation"],
    favorite: false
  },
  {
    id: "q260",
    quote: "Trust is a feeling of security that the other person will protect you. With some trust, another person will help you until it's too risky for them or a better opportunity comes along. With a lot of trust, the other party will sometimes help you even if it harms them.",
    origin: "Stuart Diamond, Getting More",
    date: "2021",
    tags: ["negotiation"],
    favorite: true
  },
  {
    id: "q261",
    quote: "He's not even listening to you until you start where he is.",
    origin: "Stuart Diamond, Getting More",
    date: "2021",
    tags: ["negotiation","parenting"],
    favorite: false
  },
  {
    id: "262",
    quote: "False-Consensus Effect:\nAssuming that everyone else reacts to things the way that you do.",
    origin: "Stuart Diamond, Getting More",
    date: "2021",
    tags: ["business"],
    favorite: true
  },
  {
    id: "q263",
    quote: "Almost everything you say in a negotiation should be a question. Try turning your statements into questions. Questions also give the other party a better chance to participate in the conversation.",
    origin: "Stuart Diamond, Getting More",
    date: "2021",
    tags: ["negotiation"],
    favorite: false
  },
  {
    id: "q264",
    quote: "If you don't know the standards of the other side, you should ask.",
    origin: "Stuart Diamond, Getting More",
    date: "2021",
    tags: ["negotiation"],
    favorite: false
  },
  {
    id: "q265",
    quote: "Naming bad behavior without making yourself the issue is powerful because it turns the other party's entire being against them - all the focus is on them.",
    origin: "Stuart Diamond, Getting More",
    date: "2021",
    tags: ["negotiation"],
    favorite: false
  },
  {
    id: "q266",
    quote: "The information you collect from others gives you the ability to better meet your goals and fulfill your needs. Remember, it is not about gaining power at the expense of others. You having more does not mean less for the other person. The pie is expanded.",
    origin: "Stuart Diamond, Getting More",
    date: "2021",
    tags: ["negotiation"],
    favorite: true
  },
  {
    id: "q267",
    quote: "Understand who the other person is, understand his concerns and perceptions, his needs and intangibles. Trade items of unequal value.",
    origin: "Stuart Diamond, Getting More",
    date: "2021",
    tags: ["negotiation"],
    favorite: false
  },
  {
    id: "q268",
    quote: "Bargaining Range:\nThe range between the most the buyer will pay and least the seller will accept.",
    origin: "Stuart Diamond, Getting More",
    date: "2021",
    tags: ["negotiation"],
    favorite: false
  },
  {
    id: "q269",
    quote: "How is my value to the company being calculated?",
    origin: "Stuart Diamond, Getting More",
    date: "2021",
    tags: ["negotiation","business"],
    favorite: true
  },
  {
    id: "q270",
    quote: "Every relationship in your life except in your family began as a transaction. Start conversations with people.",
    origin: "Stuart Diamond, Getting More",
    date: "2021",
    tags: ["negotiation","business"],
    favorite: false
  },
  {
    id: "q271",
    quote: "Understand the picture in their head.",
    origin: "Stuart Diamond, Getting More",
    date: "2021",
    tags: ["negotiation","mindset"],
    favorite: true
  },
  {
    id: "q272",
    quote: "What are my goals? Who are they? What will it take to persuade them?",
    origin: "Stuart Diamond, Getting More",
    date: "2021",
    tags: ["negotiation"],
    favorite: false
  },
  {
    id: "q273",
    quote: "System 1: automatic, quickly, no effort\nSystem 2: complex computations, choice, concentration",
    origin: "Daniel Kahneman, Thinking, Fast and Slow",
    date: "2021",
    tags: ["thinking"],
    favorite: false
  },
  {
    id: "q274",
    quote: "In the economy of ACTION,\nEFFORT is the cost.",
    origin: "Daniel Kahneman, Thinking, Fast and Slow",
    date: "2021",
    tags: ["thinking","business"],
    favorite: false
  },
  {
    id: "q275",
    quote: "Cognitive Ease = Familiarity is not easily distinguished from truth",
    origin: "Daniel Kahneman, Thinking, Fast and Slow",
    date: "2021",
    tags: ["thinking"],
    favorite: false
  },
  {
    id: "q276",
    quote: "All headlines do is satisfy our need for coherence with current events or outcomes.",
    origin: "Daniel Kahneman, Thinking, Fast and Slow",
    date: "2021",
    tags: ["thinking"],
    favorite: false
  },
  {
    id: "q277",
    quote: "Intensity Matching:\nAllows your brain to compare things that seem they should not be comparable.",
    origin: "Daniel Kahneman, Thinking, Fast and Slow",
    date: "2021",
    tags: ["thinking"],
    favorite: false
  },
  {
    id: "q278",
    quote: "A dramatic or traumatic event temporarily increases the availability of its category!",
    origin: "Daniel Kahneman, Thinking, Fast and Slow",
    date: "2021",
    tags: ["thinking"],
    favorite: false
  },
  {
    id: "q279",
    quote: "The world in our heads is not a precise replica of reality.",
    origin: "Daniel Kahneman, Thinking, Fast and Slow",
    date: "2021",
    tags: ["thinking"],
    favorite: true
  },
  {
    id: "q280",
    quote: "Anchoring by Adjustment:\nWhen was George Washington President?\n-> You know it had to be after 1776... then adjust.",
    origin: "Daniel Kahneman, Thinking, Fast and Slow",
    date: "2021",
    tags: ["thinking"],
    favorite: false
  },
  {
    id: "q281",
    quote: "Anchoring as Priming Effect:\nDid Gandhi die before or after the age of 30?\n-> 30 is a young age but why would the number be too far off the actual number... he died at 78.",
    origin: "Daniel Kahneman, Thinking, Fast and Slow",
    date: "2021",
    tags: ["thinking"],
    favorite: false
  },
  {
    id: "q282",
    quote: "Representativeness will always overpower logic in all aspects of reasoning.",
    origin: "Daniel Kahneman, Thinking, Fast and Slow",
    date: "2021",
    tags: ["thinking"],
    favorite: false
  },
  {
    id: "q283",
    quote: "Representativeness = associating someone's attributes with a predetermined stereotype.",
    origin: "Daniel Kahneman, Thinking, Fast and Slow",
    date: "2021",
    tags: ["thinking"],
    favorite: false
  },
  {
    id: "q284",
    quote: "When given context on a person or occurrence we believe it is more likely than an event or outcome that is less detailed.",
    origin: "Daniel Kahneman, Thinking, Fast and Slow",
    date: "2021",
    tags: ["thinking"],
    favorite: false
  },
  {
    id: "q285",
    quote: "We constantly overestimate the role of skill and underestimate the role of luck.",
    origin: "Daniel Kahneman, Thinking, Fast and Slow",
    date: "2021",
    tags: ["thinking","business"],
    favorite: true
  },
  {
    id: "q286",
    quote: "Planning Fallacy:\nTendency to underestimate the amount of time/money it will take to complete a task - even if it contradicts our experiences.",
    origin: "Daniel Kahneman, Thinking, Fast and Slow",
    date: "2021",
    tags: ["thinking"],
    favorite: false
  },
  {
    id: "q287",
    quote: "People dislike risk. Even if the expected return is lower, if it has less risk they will take it.\nMost choices are not based on dollar value, but the psychological values of emotion on outcomes. Their 'utility' is based on the history/reference point of wealth, not the possible outcomes.",
    origin: "Daniel Kahneman, Thinking, Fast and Slow",
    date: "2021",
    tags: ["thinking"],
    favorite: false
  },
  {
    id: "q288",
    quote: "Prospect Theory:\nHighly unlikely events are either ignored or over-weighted.",
    origin: "Daniel Kahneman, Thinking, Fast and Slow",
    date: "2021",
    tags: ["thinking"],
    favorite: false
  },
  {
    id: "q289",
    quote: "Duration Neglect:\nCounting all positive and negative memories as equal even though the length of positive far outweighs the length of the negative times.",
    origin: "Daniel Kahneman, Thinking, Fast and Slow",
    date: "2021",
    tags: ["thinking","marriage"],
    favorite: true
  },
  {
    id: "q290",
    quote: "Focusing Illusion:\nNothing in life is as important as you think it is, when you are thinking about it.",
    origin: "Daniel Kahneman, Thinking, Fast and Slow",
    date: "2021",
    tags: ["thinking","business","life"],
    favorite: true
  },
  {
    id: "q291",
    quote: "Make your 100 Bagger matter, bet big.",
    origin: "Christopher Mayer, 100 Baggers",
    date: "2021",
    tags: ["assets","investing"],
    favorite: false
  },
  {
    id: "q292",
    quote: "Coffee Can Investment:\nBuy companies you would be willing to lock away in a safety deposit box for 10 years.",
    origin: "Christopher Mayer, 100 Baggers",
    date: "2021",
    tags: ["assets","investing"],
    favorite: false
  },
  {
    id: "q293",
    quote: "Dhandho = endeavors that create wealth, while taking virtually no risk in the process.",
    origin: "Mohnish Pabrai, The Dhandho Investor",
    date: "2021",
    tags: ["assets","investing"],
    favorite: false
  },
  {
    id: "q294",
    quote: "Look for a dislocating event or large singular event scares.",
    origin: "Mohnish Pabrai, The Dhandho Investor",
    date: "2021",
    tags: ["assets","investing"],
    favorite: false
  },
  {
    id: "q295",
    quote: "Low risk and high uncertainty is a combo of asset to look for.",
    origin: "Mohnish Pabrai, The Dhandho Investor",
    date: "2021",
    tags: ["assets","investing"],
    favorite: false
  },
  {
    id: "q296",
    quote: "The goal is not to eliminate the bad, but to pursue and experience the best in the world.",
    origin: "Timothy Ferriss, The 4-Hour Workweek",
    date: "2021",
    tags: ["mindset","life"],
    favorite: false
  },
  {
    id: "q297",
    quote: "Emphasize strengths, quit trying to fix weaknesses. Incremental increases towards average or multiplication of results.",
    origin: "Timothy Ferriss, The 4-Hour Workweek",
    date: "2021",
    tags: ["mindset","career"],
    favorite: true
  },
  {
    id: "q298",
    quote: "Time is wasted because of the illusion that there is so much time available.",
    origin: "Timothy Ferriss, The 4-Hour Workweek",
    date: "2021",
    tags: ["mindset"],
    favorite: false
  },
  {
    id: "q299",
    quote: "Parkinson's Law:\nWork expands so as to fill the time available for its completion.",
    origin: "Timothy Ferriss, The 4-Hour Workweek",
    date: "2021",
    tags: ["mindset","business"],
    favorite: false
  },
  {
    id: "q300",
    quote: "The person who makes the most money is not the one who plays the most hands.",
    origin: "Tony Hsieh, Delivering Happiness",
    date: "2021",
    tags: ["business","mindset"],
    favorite: false
  },
  {
    id: "q301",
    quote: "Build with happiness at the core.",
    origin: "Tony Hsieh, Delivering Happiness",
    date: "2021",
    tags: ["business","mindset"],
    favorite: false
  },
  {
    id: "q302",
    quote: "As machines get smarter and take on suitable tasks, humans might actually find it easier to be more humane.",
    origin: "Eric Topol, Deep Medicine",
    date: "2021",
    tags: ["technology","health"],
    favorite: false
  },
  {
    id: "q303",
    quote: "If you don't get feedback, your confidence grows much faster than your accuracy.",
    origin: "Eric Topol, Deep Medicine",
    date: "2021",
    tags: ["learning","thinking"],
    favorite: false
  },
  {
    id: "q304",
    quote: "Once we have entered the age of genetic prediction, how do you control discrimination from insurers who might not want to insure someone at all based on the genetic predictions of their health?",
    origin: "ZT",
    date: "2021",
    tags: ["technology","health"],
    favorite: false
  },
  {
    id: "q305",
    quote: "Machine Learning could replace nutritionists and bridge the health/wellness gap between celebrities/professional athletes and the average Joe.",
    origin: "Eric Topol, Deep Medicine",
    date: "2021",
    tags: ["technology","health"],
    favorite: false
  },
  {
    id: "q306",
    quote: "Health records and information are currently optimized for billing purposes, not for the patient's health.",
    origin: "Eric Topol, Deep Medicine",
    date: "2021",
    tags: ["health","business"],
    favorite: false
  },
  {
    id: "q307",
    quote: "The Four Stages of Societies:\n1. Hunter/Gatherer\n2. Agricultural\n3. Industrial\n4. Information",
    origin: "James Dale Davidson & William Rees-Mogg, The Sovereign Individual",
    date: "2021",
    tags: ["theory","technology"],
    favorite: false
  },
  {
    id: "q308",
    quote: "When the phrase \"all men are created equal\" did that really refer to the fact that now with equal opportunities to weapons, all men have an equal chance to kill each other? Prior to this many farmers had no access or money to acquire weapons equal to that of the military.",
    origin: "James Dale Davidson & William Rees-Mogg, The Sovereign Individual",
    date: "2021",
    tags: ["theory"],
    favorite: false
  },
  {
    id: "q309",
    quote: "The more widely dispersed key technologies are, the more widely dispersed power will tend to be and the smaller the optimum scale of government.",
    origin: "James Dale Davidson & William Rees-Mogg, The Sovereign Individual",
    date: "2021",
    tags: ["technology","theory"],
    favorite: false
  },
  {
    id: "q310",
    quote: "Too often it's a career limiting move to question the way things are done in an \"established\" organization.",
    origin: "ZT",
    date: "2021",
    tags: ["career","mindset"],
    favorite: true
  },
  {
    id: "q311",
    quote: "In the Industrial Age machines were made so that any input with a tool could produce the same output. Different skill levels, but a hammer is a hammer. In the Information Age outputs are individual and solely based on the input, magnifying the gap between skilled and unskilled workers.",
    origin: "James Dale Davidson & William Rees-Mogg, The Sovereign Individual",
    date: "2021",
    tags: ["technology","career"],
    favorite: false
  },
  {
    id: "q312",
    quote: "No government's laws have ever exclusively applied at sea. What makes you think a government will exclusively control the infinite world of cyberspace.",
    origin: "James Dale Davidson & William Rees-Mogg, The Sovereign Individual",
    date: "2021",
    tags: ["technology","theory"],
    favorite: false
  },
  {
    id: "q313",
    quote: "Cash transcended the world of barter, no longer did you need to find two who offer and want similar things.",
    origin: "James Dale Davidson & William Rees-Mogg, The Sovereign Individual",
    date: "2021",
    tags: ["money","assets"],
    favorite: false
  },
  {
    id: "q314",
    quote: "Big cities are leftover baggage from the Industrial Era.",
    origin: "James Dale Davidson & William Rees-Mogg, The Sovereign Individual",
    date: "2021",
    tags: ["theory"],
    favorite: false
  },
  {
    id: "q315",
    quote: "Emotional Granularity = the ability to put feelings into words with a high degree of specificity and precision.",
    origin: "Lisa Feldman Barrett, How Emotions Are Made",
    date: "2021",
    tags: ["psychology","emotions"],
    favorite: false
  },
  {
    id: "q316",
    quote: "Someone who uses anxious or depressed interchangeably has low emotional granularity since these descriptions are complete opposite.",
    origin: "Lisa Feldman Barrett, How Emotions Are Made",
    date: "2021",
    tags: ["psychology","emotions"],
    favorite: false
  },
  {
    id: "q317",
    quote: "All emotions should be seen as contextual, but to what extent. Your emotion about stomach churning are different at the dinner table, the start of flu season, or in a court room with a sketchy person. It's just your mind making sense of your body and the world around it.",
    origin: "Lisa Feldman Barrett, How Emotions Are Made",
    date: "2021",
    tags: ["psychology","emotions"],
    favorite: false
  },
  {
    id: "q318",
    quote: "Emotions cannot be broken down into ingredients, just like bread does not taste like each of its ingredients individually. They are irreducible.",
    origin: "Lisa Feldman Barrett, How Emotions Are Made",
    date: "2021",
    tags: ["psychology","emotions"],
    favorite: false
  },
  {
    id: "q319",
    quote: "Without a receiver there is no sound, only air moving. It is that air moving, hitting our ear drum which makes sound. Same with color, it is just the reflection of light into the eye as a known concept.",
    origin: "Lisa Feldman Barrett, How Emotions Are Made",
    date: "2021",
    tags: ["psychology","thinking"],
    favorite: false
  },
  {
    id: "q320",
    quote: "To communicate an emotion with someone you need a shared understanding of that emotion.",
    origin: "Lisa Feldman Barrett, How Emotions Are Made",
    date: "2021",
    tags: ["psychology","emotions"],
    favorite: false
  },
  {
    id: "q321",
    quote: "Emotions with Children:\nWrong: You're being bad, stop.\nWrong: Good job, proud of you.\nRight: Stop hitting your brother, it hurts him.\nRight: You did a good thing, restraining from hitting your brother.",
    origin: "Lisa Feldman Barrett, How Emotions Are Made",
    date: "2021",
    tags: ["psychology","parenting"],
    favorite: false
  },
  {
    id: "q322",
    quote: "Mathematics is simply a tool to meditate, rather than to compute.",
    origin: "Nassim Nicholas Taleb, Fooled by Randomness",
    date: "2021",
    tags: ["thinking"],
    favorite: false
  },
  {
    id: "q323",
    quote: "It's not how likely an event happens that matters, it is how much is made when it happens that matters. Frequency is not what matters, magnitude is.",
    origin: "Nassim Nicholas Taleb, Fooled by Randomness",
    date: "2021",
    tags: ["thinking","assets"],
    favorite: false
  },
  {
    id: "q324",
    quote: "No one accepts randomness on their success, but they are eager to accept randomness in failure.",
    origin: "Nassim Nicholas Taleb, Fooled by Randomness",
    date: "2021",
    tags: ["thinking","mindset"],
    favorite: false
  },
  {
    id: "q325",
    quote: "1. Madness of the Markets = The value of the company doesn't change as much as the stock price.\n2. How much is the business worth?\n3. P/E & Return on Assets.\n4. Magic Formula = High ROA & Low P/E; Rank each and add together to get total rank.",
    origin: "Joel Greenblatt, The Little Book That Beats the Market",
    date: "2021",
    tags: ["assets","investing"],
    favorite: false
  },
  {
    id: "q326",
    quote: "You are trained to believe you \"owe\" something to the government.",
    origin: "Tom Wheelwright, Tax-Free Wealth",
    date: "2021",
    tags: ["taxes","mindset"],
    favorite: false
  },
  {
    id: "q327",
    quote: "Make your business a family business; \"pay\" your child to be a bookkeeper at the normal bookkeeper rate.",
    origin: "Tom Wheelwright, Tax-Free Wealth",
    date: "2021",
    tags: ["taxes","business"],
    favorite: false
  },
  {
    id: "q328",
    quote: "DEPRECIATION.",
    origin: "Tom Wheelwright, Tax-Free Wealth",
    date: "2021",
    tags: ["taxes","business"],
    favorite: false
  },
  {
    id: "q329",
    quote: "Utilize cost segregation when available.",
    origin: "Tom Wheelwright, Tax-Free Wealth",
    date: "2021",
    tags: ["taxes","business"],
    favorite: false
  },
  {
    id: "q330",
    quote: "You only have to pay yourself the average amount for your position. Not too little or too much.",
    origin: "Tom Wheelwright, Tax-Free Wealth",
    date: "2021",
    tags: ["taxes","business"],
    favorite: false
  },
  {
    id: "q331",
    quote: "\"What do you think we pay you so much for?\"\nRealize you are trading your time for optionality and money. Sometimes your time isn't worth any amount of money.",
    origin: "ZT",
    date: "2021",
    tags: ["career","mindset"],
    favorite: true
  },
  {
    id: "q332",
    quote: "Look for a company that feels like they are wasting money by investing in anything BUT themselves.",
    origin: "ZT",
    date: "2021",
    tags: ["assets","investing"],
    favorite: true
  },
  {
    id: "q333",
    quote: "Imagine an AI that makes movies, it reads reviews of hundreds of thousands of movies in a genre. Learns what people liked and disliked and then curated movies from scratch based on the knowledge learned. The costs would be fractional and the movies would be an order of magnitude better.",
    origin: "Max Tegmark, Life 3.0",
    date: "2021",
    tags: ["technology"],
    favorite: false
  },
  {
    id: "q334",
    quote: "Technology is giving life the potential to flourish like never before - or to self-destruct.",
    origin: "Max Tegmark, Life 3.0",
    date: "2021",
    tags: ["technology","life"],
    favorite: true
  },
  {
    id: "q335",
    quote: "Winograd Schema Challenge = designed to be an improvement from the Turing test.\nUses multiple choice questions for natural language processing and \"common sense reasoning.\"",
    origin: "Max Tegmark, Life 3.0",
    date: "2021",
    tags: ["technology"],
    favorite: false
  },
  {
    id: "q336",
    quote: "A super intelligent AI could learn traits from people to figure out what the fastest/best way that person can learn something. Then create/cultivate the method of learning on any subject.",
    origin: "Max Tegmark, Life 3.0",
    date: "2021",
    tags: ["technology","learning"],
    favorite: false
  },
  {
    id: "q337",
    quote: "Job requirements in an AI world:\n1. Social interaction with people\n2. Creativity\n3. Unpredictable Environments",
    origin: "Max Tegmark, Life 3.0",
    date: "2021",
    tags: ["technology","career"],
    favorite: false
  },
  {
    id: "q338",
    quote: "Imagine everyone over the age of 5 dies except you. You are locked away because the 5 year olds see you as a threat. How do you get out? When you try to convince them of something they don't trust you enough.... This is what it would be like once a super intelligence AI realizes the humans that have confined it are actually standing in the way of achieving/completing the mission it was given.",
    origin: "Max Tegmark, Life 3.0",
    date: "2021",
    tags: ["technology","ai"],
    favorite: false
  },
  {
    id: "q339",
    quote: "It's wasteful to coordinate unnecessarily over large distances.",
    origin: "Max Tegmark, Life 3.0",
    date: "2021",
    tags: ["technology","ai"],
    favorite: false
  },
  {
    id: "q340",
    quote: "The aviation industry didn't start with mechanical birds, so nothing says Artificial Intelligence must be in the form of a human body. Maybe we can remove the drawback of the body's shape and make it more efficient.",
    origin: "Max Tegmark, Life 3.0",
    date: "2021",
    tags: ["technology","ai"],
    favorite: false
  },
  {
    id: "q341",
    quote: "We're building increasingly intelligent machines to help us accomplish our goals. Insofar as we build such machines to exhibit goal-oriented behavior, we strive to align the machine goals with ours.",
    origin: "Max Tegmark, Life 3.0",
    date: "2021",
    tags: ["technology","ai"],
    favorite: false
  },
  {
    id: "q342",
    quote: "Can we change the goals of an AI who is smarter than us?",
    origin: "Max Tegmark, Life 3.0",
    date: "2021",
    tags: ["technology","ai"],
    favorite: true
  },
  {
    id: "q343",
    quote: "We should strive to grow consciousness itself - to generate bigger, brighter lights in an otherwise dark universe.",
    origin: "Max Tegmark, Life 3.0",
    date: "2021",
    tags: ["technology","life"],
    favorite: false
  },
  {
    id: "q344",
    quote: "The saddest aspect of life right now is that science gathers knowledge faster than society gathers wisdom.",
    origin: "Max Tegmark, Life 3.0",
    date: "2021",
    tags: ["technology","thinking"],
    favorite: false
  },
  {
    id: "q345",
    quote: "Is the painter passionate about the paint and his brushes, or about the inspiration that it leaves on his audience?",
    origin: "ZT",
    date: "2021",
    tags: ["mindset"],
    favorite: true
  },
  {
    id: "q346",
    quote: "Marketability of Money:\n1. Divisible\n2. Durable\n3. Recognizable\n4. Portable\n5. Scarce\n*Gold originally won out because of (5); no one cracked alchemy. It is now limited by (4) and (1).",
    origin: "ZT",
    date: "2021",
    tags: ["money","assets"],
    favorite: true
  },
  {
    id: "q347",
    quote: "wei wuwei = \"doing by not doing\"",
    origin: "Mark Spitznagel, The Dao of Capital",
    date: "2021",
    tags: ["thinking","mindset"],
    favorite: false
  },
  {
    id: "q348",
    quote: "A fisherman must live on less or starve if need be to create a tool for fishing. In the short term he has less, but in the long run he has bountiful amount of fish to eat.",
    origin: "Mark Spitznagel, The Dao of Capital",
    date: "2021",
    tags: ["investing","assets"],
    favorite: false
  },
  {
    id: "q349",
    quote: "Allow tiny natural fires, because if the brush doesn't burn off naturally it will compound to make an extreme fire.",
    origin: "Mark Spitznagel, The Dao of Capital",
    date: "2021",
    tags: ["thinking","theory"],
    favorite: false
  },
  {
    id: "q350",
    quote: "A capitalist free market will balance itself out naturally. Interventions only lower the stability of the balancing actions.",
    origin: "Mark Spitznagel, The Dao of Capital",
    date: "2021",
    tags: ["theory","assets"],
    favorite: false
  },
  {
    id: "q351",
    quote: "Universal basic income will protect the poor against job losses and economic dislocation while protecting the rich from populist rage.",
    origin: "Yuval Noah Harari, 21 Lessons for the 21st Century",
    date: "2021",
    tags: ["theory","money"],
    favorite: false
  },
  {
    id: "q352",
    quote: "UBS = Universal Basic Services\nProviding free education, healthcare, transport, so forth.",
    origin: "Yuval Noah Harari, 21 Lessons for the 21st Century",
    date: "2021",
    tags: ["theory","money"],
    favorite: false
  },
  {
    id: "q353",
    quote: "Truth today is defined by the top results of the Google search.",
    origin: "Yuval Noah Harari, 21 Lessons for the 21st Century",
    date: "2021",
    tags: ["thinking","technology"],
    favorite: false
  },
  {
    id: "q354",
    quote: "Nationalism is thinking your country is unique.\nUltra-Nationalism is thinking your country is supreme.",
    origin: "Yuval Noah Harari, 21 Lessons for the 21st Century",
    date: "2021",
    tags: ["theory"],
    favorite: false
  },
  {
    id: "q355",
    quote: "Morality doesn't mean following divinities, it means reducing suffering. You need to develop a deep appreciation of suffering.",
    origin: "Yuval Noah Harari, 21 Lessons for the 21st Century",
    date: "2021",
    tags: ["mindset","life"],
    favorite: true
  },
  {
    id: "q356",
    quote: "What gave Homo sapiens an edge over other animals was not rationality but our unparalleled ability to think together in large groups.",
    origin: "Yuval Noah Harari, 21 Lessons for the 21st Century",
    date: "2021",
    tags: ["thinking","psychology"],
    favorite: false
  },
  {
    id: "q357",
    quote: "Run fast, don't take much luggage with you and leave all your illusions behind - they're very heavy.",
    origin: "Yuval Noah Harari, 21 Lessons for the 21st Century",
    date: "2021",
    tags: ["mindset"],
    favorite: false
  },
  {
    id: "q358",
    quote: "Absolute poverty deprives our body of necessity, relative poverty makes us dissatisfied with how much we have.",
    origin: "Vicki Robin, Your Money or Your Life",
    date: "2021",
    tags: ["money","mindset"],
    favorite: false
  },
  {
    id: "q359",
    quote: "Whoever dies with the most toys, wins... Is that really how we should be grading the fulfillment of our lives?",
    origin: "Vicki Robin, Your Money or Your Life",
    date: "2021",
    tags: ["money","mindset"],
    favorite: false
  },
  {
    id: "q360",
    quote: "The only true currency is your life energy.",
    origin: "Vicki Robin, Your Money or Your Life",
    date: "2021",
    tags: ["money","life"],
    favorite: false
  },
  {
    id: "q361",
    quote: "Bitcoin = distributed software that allows for transfer of value using a currency protected from unexpected inflation without relying on trusted third parties.",
    origin: "Saifedean Ammous, The Bitcoin Standard",
    date: "2021",
    tags: ["money","bitcoin"],
    favorite: false
  },
  {
    id: "q362",
    quote: "Money = widely accepted medium of exchange\nScalability across scales, space, and time.",
    origin: "Saifedean Ammous, The Bitcoin Standard",
    date: "2021",
    tags: ["money"],
    favorite: false
  },
  {
    id: "q363",
    quote: "Money that is easy to produce is no money at all.",
    origin: "Saifedean Ammous, The Bitcoin Standard",
    date: "2021",
    tags: ["money"],
    favorite: false
  },
  {
    id: "q364",
    quote: "Americans are convinced they are working to \"improve their standard of living\" rather than to satisfy basic economic needs.",
    origin: "Saifedean Ammous, The Bitcoin Standard",
    date: "2021",
    tags: ["money","mindset"],
    favorite: false
  },
  {
    id: "q365",
    quote: "Changing the unit at which something is measured does nothing but nominally increase psychologically, but nothing is actually increasing.",
    origin: "Saifedean Ammous, The Bitcoin Standard",
    date: "2021",
    tags: ["money","thinking"],
    favorite: false
  },
  {
    id: "q366",
    quote: "Goods and services can travel across borders and jurisdictions effortlessly, why can't money?",
    origin: "Saifedean Ammous, The Bitcoin Standard",
    date: "2021",
    tags: ["money"],
    favorite: false
  },
  {
    id: "q367",
    quote: "Why is the steady increase of monetary supply a \"given\" now? This disincentivizes saving and investing in the future.",
    origin: "Saifedean Ammous, The Bitcoin Standard",
    date: "2021",
    tags: ["money"],
    favorite: false
  },
  {
    id: "q368",
    quote: "A bank cannot go out of business, if it is FDIC approved then if it has a liquidity problem it will be bailed out to \"not show institutional weakness\" and if it is making money it keeps it all.",
    origin: "Saifedean Ammous, The Bitcoin Standard",
    date: "2021",
    tags: ["money","business"],
    favorite: false
  },
  {
    id: "q369",
    quote: "Bitcoin offers a monetary system built completely on voluntary peaceful cooperation.",
    origin: "Saifedean Ammous, The Bitcoin Standard",
    date: "2021",
    tags: ["money","bitcoin"],
    favorite: false
  },
  {
    id: "q370",
    quote: "The first central bank purchase of Bitcoin could lead to a reverse bank run on Bitcoin.",
    origin: "Saifedean Ammous, The Bitcoin Standard",
    date: "2021",
    tags: ["money","bitcoin"],
    favorite: false
  },
  {
    id: "q371",
    quote: "Being an entirely voluntary system, Bitcoin can only operate if it is honest; as users can leave it very easily otherwise.",
    origin: "Saifedean Ammous, The Bitcoin Standard",
    date: "2021",
    tags: ["money","bitcoin"],
    favorite: false
  },
  {
    id: "q372",
    quote: "Knowing your family history can save your life.",
    origin: "Francis S. Collins, The Language of Life",
    date: "2026",
    tags: ["genetics","health"],
    favorite: false
  },
  {
    id: "q373",
    quote: "Health professionals don't always know the answers.",
    origin: "Francis S. Collins, The Language of Life",
    date: "2026",
    tags: ["health"],
    favorite: false
  },
  {
    id: "q374",
    quote: "DNA testing in the proper circumstances provides much-needed answers, providing powerful predictions of risk for other family members.",
    origin: "Francis S. Collins, The Language of Life",
    date: "2026",
    tags: ["genetics","health"],
    favorite: false
  },
  {
    id: "q375",
    quote: "The progress of gene therapy over the course of the last 25 years (1985-2010) has been frustratingly slow.",
    origin: "Francis S. Collins, The Language of Life",
    date: "2026",
    tags: ["genetics","technology"],
    favorite: false
  },
  {
    id: "q376",
    quote: "There is no question newborn screening provides a remarkable advance in the early identification of treatable genetic conditions.",
    origin: "Francis S. Collins, The Language of Life",
    date: "2026",
    tags: ["genetics","health"],
    favorite: false
  },
  {
    id: "q377",
    quote: "Roughly 60 to 70 percent of one's adult body weight is determined by genes.",
    origin: "Francis S. Collins, The Language of Life",
    date: "2026",
    tags: ["genetics","health"],
    favorite: false
  },
  {
    id: "q378",
    quote: "DNA testing will never be a match for commitment to parenting.",
    origin: "Francis S. Collins, The Language of Life",
    date: "2026",
    tags: ["genetics","parenting"],
    favorite: false
  },
  {
    id: "q379",
    quote: "Inheritance follows rather predictable statistical rules, DNA tests can be fairly definitive, and outcomes are reasonably predictable.",
    origin: "Francis S. Collins, The Language of Life",
    date: "2026",
    tags: ["genetics"],
    favorite: false
  },
  {
    id: "q380",
    quote: "Diabetes, common cancers, heart disease, stroke, and mental illness do not follow simple inheritance patterns, but they are still heavily influenced by genetics.",
    origin: "Francis S. Collins, The Language of Life",
    date: "2026",
    tags: ["genetics","health"],
    favorite: false
  },
  {
    id: "q381",
    quote: "Genes load the gun, and environment pulls the trigger.",
    origin: "Francis S. Collins, The Language of Life",
    date: "2026",
    tags: ["genetics","health"],
    favorite: true
  },
  {
    id: "q382",
    quote: "Three major factors people generally use to assess whether or not they want genetic information:\n1. How big is the risk?\n2. What is the burden of the disease?\n3. What can I do about it?\n\nDesire to Know = Risk x Burden x Intervention",
    origin: "Francis S. Collins, The Language of Life",
    date: "2026",
    tags: ["genetics","thinking"],
    favorite: false
  },
  {
    id: "q383",
    quote: "The risk of death at any particular age among people with diabetes is about twice that of people without diabetes.",
    origin: "Francis S. Collins, The Language of Life",
    date: "2026",
    tags: ["health"],
    favorite: false
  },
  {
    id: "q384",
    quote: "The American Society of Human Genetics holds an annual meeting.",
    origin: "Francis S. Collins, The Language of Life",
    date: "2026",
    tags: ["genetics"],
    favorite: false
  },
  {
    id: "q385",
    quote: "The BRCA1 risk can be passed down through males... daughters then face about an 80 percent chance of breast cancer and a 50 percent chance of ovarian cancer.",
    origin: "Francis S. Collins, The Language of Life",
    date: "2026",
    tags: ["genetics","health"],
    favorite: false
  },
  {
    id: "q386",
    quote: "Our genomes contain particular genes that play an important role in cell growth. But if they mutate in unfortunate ways, these same well-mannered genes can turn bad, leading to unrestrained cell growth and cancer.",
    origin: "Francis S. Collins, The Language of Life",
    date: "2026",
    tags: ["genetics","health"],
    favorite: false
  },
  {
    id: "q387",
    quote: "Myriad Genetics received a patent on the BRCA1 and BRCA2 diagnostic testing.",
    origin: "Francis S. Collins, The Language of Life",
    date: "2026",
    tags: ["genetics","business"],
    favorite: false
  },
  {
    id: "q388",
    quote: "Smoking directly alters the DNA in the mouth, esophagus, and lungs, and it also raises the risk of cancer in the pancreas, bladder, colon, and elsewhere.",
    origin: "Francis S. Collins, The Language of Life",
    date: "2026",
    tags: ["genetics","health"],
    favorite: false
  },
  {
    id: "q389",
    quote: "Within 10-15 years after quitting, the risk of heart disease is the same for a former smoker as for someone who has never smoked, and the risk of lung cancer has been cut in half.",
    origin: "Francis S. Collins, The Language of Life",
    date: "2026",
    tags: ["health"],
    favorite: false
  },
  {
    id: "q390",
    quote: "Organic compound benzene can be activated by the body into carcinogenic compounds and can increase the risk of leukemia.",
    origin: "Francis S. Collins, The Language of Life",
    date: "2026",
    tags: ["health"],
    favorite: false
  },
  {
    id: "q391",
    quote: "A diet high in fruit and vegetables, low in red meat, is associated with a reduced risk of cancer.",
    origin: "Francis S. Collins, The Language of Life",
    date: "2026",
    tags: ["health"],
    favorite: false
  },
  {
    id: "q392",
    quote: "Leukemia and Lymphoma Society.",
    origin: "Francis S. Collins, The Language of Life",
    date: "2026",
    tags: ["health"],
    favorite: false
  },
  {
    id: "q393",
    quote: "Latest developments in cancer prevention:\nwww.cancer.gov/cancertopics/prevention-genetics-causes",
    origin: "Francis S. Collins, The Language of Life",
    date: "2026",
    tags: ["health","genetics"],
    favorite: false
  },
  {
    id: "q394",
    quote: "If chemotherapy fails, the recommended treatment for leukemia is a stem cell transplant, despite the high risk of complications and even death.",
    origin: "Francis S. Collins, The Language of Life",
    date: "2026",
    tags: ["health"],
    favorite: false
  },
  {
    id: "q395",
    quote: "When HIV infects a cell, its RNA is converted into DNA. That DNA is then inserted into the genome of the infected cell, where it proceeds to make copies of itself. The predominant human cell type that is infected, called a T cell, is a major part of the immune system.",
    origin: "Francis S. Collins, The Language of Life",
    date: "2026",
    tags: ["genetics","health"],
    favorite: false
  },
  {
    id: "q396",
    quote: "External stimulation during early childhood is essential for normal brain development, producing a profound effect on which connections get made or broken. Even in adulthood, the experience of learning new information results in changes in neural connections.",
    origin: "Francis S. Collins, The Language of Life",
    date: "2026",
    tags: ["learning","parenting"],
    favorite: false
  },
  {
    id: "q397",
    quote: "Adverse drug reactions are the fifth leading cause of death in the United States.",
    origin: "Francis S. Collins, The Language of Life",
    date: "2026",
    tags: ["health"],
    favorite: false
  },
  {
    id: "q398",
    quote: "As for the future, your task is not to foresee, but to enable it.",
    origin: "Francis S. Collins, The Language of Life",
    date: "2026",
    tags: ["mindset","life"],
    favorite: false
  },
];
