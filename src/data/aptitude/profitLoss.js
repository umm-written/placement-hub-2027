export const profitLossLessons = [
  {
    id: "basics", title: "Cost price, selling price, profit and loss", duration: "7 min",
    content: "Cost Price (CP) is the amount paid to acquire an article. Selling Price (SP) is the amount received when it is sold. If SP is greater than CP there is a profit; if SP is lower there is a loss. Profit and loss percentages are calculated on CP unless the question explicitly says otherwise.",
    formula: "Profit = SP − CP  |  Loss = CP − SP\nProfit% = (Profit / CP) × 100  |  Loss% = (Loss / CP) × 100",
    example: "An article costs ₹800 and sells for ₹920. Profit = 920 − 800 = ₹120. Profit% = 120/800 × 100 = 15%.",
    tip: "Always identify CP before calculating profit or loss percentage. The denominator is usually CP, not SP."
  },
  {
    id: "sp-cp", title: "Finding CP or SP from a percentage", duration: "7 min",
    content: "A profit of p% means the selling price is (100 + p)% of CP. A loss of l% means SP is (100 − l)% of CP. Reverse the multiplier when CP is unknown.",
    formula: "SP = CP × (100 + profit%) / 100\nSP = CP × (100 − loss%) / 100\nCP = SP × 100 / (100 ± rate)",
    example: "An article is sold for ₹1,080 at 20% profit. CP = 1080 × 100/120 = ₹900.",
    tip: "If the question gives SP and asks CP, divide by the appropriate multiplier; do not subtract the percentage from SP."
  },
  {
    id: "markup-discount", title: "Marked price and discount", duration: "8 min",
    content: "Marked Price (MP) is the displayed/list price. A discount is calculated on MP, while profit or loss is calculated on CP. A shopkeeper can offer a discount and still earn a profit if MP is sufficiently above CP.",
    formula: "SP = MP × (100 − discount%) / 100\nProfit% = (SP − CP) / CP × 100",
    example: "CP = ₹800. The article is marked 50% above CP, so MP = ₹1,200. A 20% discount gives SP = ₹960. Profit = ₹160 = 20%.",
    tip: "Use CP = 100 as a base when only percentages are involved. Apply markup first, then discount."
  },
  {
    id: "successive-discounts", title: "Successive discounts and equivalent discount", duration: "6 min",
    content: "When two or more discounts are applied one after another, each discount is calculated on the reduced price. The percentages cannot simply be added.",
    formula: "Equivalent discount = a + b − (ab / 100)\nFor three discounts, multiply all remaining-price multipliers.",
    example: "A ₹2,000 item receives discounts of 20% and 10%. Final price = 2000 × 0.8 × 0.9 = ₹1,440. Equivalent discount = 28%.",
    tip: "A 20% discount followed by 10% is 28% overall, not 30%."
  },
  {
    id: "same-article", title: "Same article: gain/loss and changed selling price", duration: "7 min",
    content: "Some questions compare two selling prices for the same article. The difference between the two selling prices represents the difference between the stated profit/loss amounts. Express both prices in terms of CP.",
    formula: "SP₁ = CP × (1 + p/100)\nSP₂ = CP × (1 − l/100)\nDifference = CP × (p + l)/100",
    example: "An article is sold at 20% profit. If it had been sold for ₹150 less, there would have been a 10% loss. The 30 percentage-point gap equals ₹150, so CP = 150 × 100/30 = ₹500.",
    tip: "Convert both situations to percentages of the same CP before comparing."
  },
  {
    id: "multiple-articles", title: "Multiple articles and overall profit/loss", duration: "8 min",
    content: "For multiple items, calculate total CP and total SP, then compare the totals. Do not take a simple average of individual profit/loss percentages unless the cost prices are equal.",
    formula: "Overall profit/loss = Total SP − Total CP\nOverall % = (Overall profit or loss / Total CP) × 100",
    example: "A trader buys two items for ₹1,000 each. One is sold at 20% profit (₹1,200) and the other at 10% loss (₹900). Total CP = ₹2,000; total SP = ₹2,100; overall profit = 5%.",
    tip: "If individual CPs are unknown but their sum is known, form simultaneous equations or use alligation when the rates and overall result are given."
  },
  {
    id: "false-weight", title: "Faulty weights and dishonest trade", duration: "8 min",
    content: "A seller may gain by charging for a full kilogram but delivering less than a kilogram. Combine the effective quantity delivered with the selling price and any discount. Compare the actual revenue per true kilogram with the purchase cost.",
    formula: "Effective revenue = quoted price × (actual quantity delivered / stated quantity) × (1 − discount%)",
    example: "A shop displays ₹100/kg, gives 10% discount, but supplies only 900 g for a stated kilogram. Revenue for the 900 g is ₹90. This is equivalent to ₹100 per true kg? No: ₹90/0.9 = ₹100 per kg. Compare that with the seller's purchase cost per kg.",
    tip: "Translate the faulty scale into the actual quantity delivered first. Be careful whether the question describes the scale reading or the quantity charged."
  },
  {
    id: "advanced-mix", title: "Advanced applications and reverse reasoning", duration: "9 min",
    content: "NQT questions may combine profit/loss with ratios, weighted averages, spoiled goods, bargaining or a target overall gain. Build equations from total cost and total selling price instead of guessing a percentage average.",
    formula: "If total CP = C and overall gain = G, then total SP = C + G.\nFor items x and y: x + y = C; (1 + p)x + (1 − l)y = C + G.",
    example: "A cow and horse cost ₹3,00,000 together. The cow earns 20% and the horse loses 10%. Overall gain is ₹4,200. Let cow CP = x; horse CP = 3,00,000 − x. Then 1.2x + 0.9(3,00,000 − x) = 3,04,200, giving x = ₹1,14,000.",
    tip: "For mixed items, calculate rupee profit/loss on each unknown CP and add them. The overall percentage is weighted by CP."
  }
];

export const profitLossQuestions = [
  {id:"pl01",level:"Foundation",topic:"Basic profit",time:45,question:"An article is bought for ₹640 and sold for ₹736. Find the profit percentage.",options:["12%","15%","18%","20%"],answer:1,explanation:"Profit = 736 − 640 = ₹96. Profit% = 96/640 × 100 = 15%."},
  {id:"pl02",level:"Foundation",topic:"Basic loss",time:45,question:"A chair costing ₹1,250 is sold for ₹1,100. What is the loss percentage?",options:["10%","12%","15%","18%"],answer:1,explanation:"Loss = 1250 − 1100 = ₹150. Loss% = 150/1250 × 100 = 12%."},
  {id:"pl03",level:"Foundation",topic:"Finding selling price",time:45,question:"The cost price of a bag is ₹900. At what price should it be sold to earn 18% profit?",options:["₹1,042","₹1,062","₹1,080","₹1,100"],answer:1,explanation:"SP = 900 × 1.18 = ₹1,062."},
  {id:"pl04",level:"Foundation",topic:"Finding cost price",time:50,question:"An article is sold for ₹1,530 at a loss of 10%. Find its cost price.",options:["₹1,650","₹1,680","₹1,700","₹1,720"],answer:2,explanation:"₹1,530 is 90% of CP. CP = 1530/0.9 = ₹1,700."},
  {id:"pl05",level:"Foundation",topic:"Discount",time:50,question:"A shirt marked at ₹1,200 is sold at a discount of 15%. Find its selling price.",options:["₹980","₹1,000","₹1,020","₹1,050"],answer:2,explanation:"SP = 1200 × 0.85 = ₹1,020."},
  {id:"pl06",level:"Foundation",topic:"Markup",time:55,question:"An item costs ₹500. It is marked 30% above cost and sold at the marked price. Find the profit.",options:["₹100","₹125","₹150","₹175"],answer:2,explanation:"MP = SP = 500 × 1.30 = ₹650. Profit = ₹150."},
  {id:"pl07",level:"TCS NQT",topic:"Markup and discount",time:75,question:"A trader marks an article 40% above CP and gives a 15% discount on MP. What is the profit percentage?",options:["15%","19%","20%","21%"],answer:1,explanation:"Take CP = 100. MP = 140. SP = 140 × 0.85 = 119. Profit = 19%."},
  {id:"pl08",level:"TCS NQT",topic:"Successive discounts",time:75,question:"A product marked at ₹3,000 is sold after successive discounts of 20% and 15%. Find the final price.",options:["₹2,000","₹2,040","₹2,100","₹2,160"],answer:1,explanation:"Final price = 3000 × 0.8 × 0.85 = ₹2,040. Equivalent discount is 32%, not 35%."},
  {id:"pl09",level:"TCS NQT",topic:"Same article",time:80,question:"An article is sold at 25% profit. If it were sold for ₹180 less, there would be a 5% loss. Find its cost price.",options:["₹600","₹650","₹700","₹750"],answer:2,explanation:"The difference is 25 + 5 = 30% of CP. CP = 180 × 100/30 = ₹600. Correct option: ₹600.",},
  {id:"pl10",level:"TCS NQT",topic:"Overall profit",time:85,question:"A trader buys two articles for ₹2,000 each. He sells one at 15% profit and the other at 10% loss. Find the overall profit or loss percentage.",options:["2.5% profit","2.5% loss","5% profit","5% loss"],answer:0,explanation:"Total CP = ₹4,000. SPs = 2300 and 1800, so total SP = ₹4,100. Profit = ₹100 = 2.5%."},
  {id:"pl11",level:"TCS NQT",topic:"Marked price",time:80,question:"A coat's marked price is 40% below its suggested retail price. A customer buys it for half the marked price. What percentage below the suggested retail price did the customer pay?",options:["60%","65%","70%","75%"],answer:2,explanation:"Take suggested retail price = 100. MP = 60; paid price = 30. The customer paid 70% less than the suggested retail price."},
  {id:"pl12",level:"TCS NQT",topic:"Faulty weights",time:90,question:"A shopkeeper buys rice at ₹40 per true kg and charges ₹40 for a stated kilogram, but the scale delivers only 800 g. Ignoring other costs, what is the profit percentage?",options:["20%","25%","30%","40%"],answer:1,explanation:"For ₹40 received, the shopkeeper gives 0.8 kg that costs 0.8 × 40 = ₹32. Profit = ₹8 on ₹32, so profit% = 25%."},
  {id:"pl13",level:"TCS NQT",topic:"Combined transaction",time:95,question:"A trader buys a cow and a horse for ₹3,00,000. The cow is sold at 20% profit and the horse at 10% loss. If the overall gain is ₹4,200, find the cost price of the cow.",options:["₹1,00,000","₹1,14,000","₹1,20,000","₹1,40,000"],answer:1,explanation:"Let cow CP = x and horse CP = 3,00,000 − x. 1.2x + 0.9(3,00,000 − x) = 3,04,200. Thus 0.3x = 34,200 and x = ₹1,14,000."},
  {id:"pl14",level:"TCS NQT",topic:"No profit no loss",time:90,question:"A seller lists wheat at ₹3 per kg and gives a 10% discount. If the customer is charged for 1 kg but receives only 900 g, how much does the customer pay for the 900 g delivered?",options:["₹2.40","₹2.50","₹2.70","₹3.00"],answer:2,explanation:"The 10% discount is applied to the listed ₹3 price: 3 × 0.9 = ₹2.70. The customer pays ₹2.70 for the 900 g actually delivered."},
  {id:"pl15",level:"TCS NQT",topic:"Target profit",time:90,question:"One-third of a 24 kg stock of beans spoils. The remaining beans are sold at ₹200 per kg. If the trader makes a profit equal to twice the total cost price, what was the purchase cost per kg?",options:["₹40","₹44.44","₹50","₹55"],answer:1,explanation:"Remaining stock = 16 kg, so SP = 16 × 200 = ₹3,200. Let purchase cost be x per kg; total CP = 24x. Profit = 2 × CP, so SP = 3 × CP. Hence 3200 = 72x and x = ₹44.44 (approximately)."},
  {id:"pl16",level:"Advanced",topic:"Overall gain and equations",time:110,question:"Two machines together cost ₹2,00,000. One is sold at 20% profit and the other at 10% loss. The total gain is ₹4,000. Find the cost price of the machine sold at 20% profit.",options:["₹70,000","₹80,000","₹1,00,000","₹1,20,000"],answer:1,explanation:"Let its CP be x. 1.2x + 0.9(2,00,000 − x) = 2,04,000. Thus 0.3x = 24,000, so x = ₹80,000."},
  {id:"pl17",level:"Advanced",topic:"Reverse discount and profit",time:110,question:"After a 15% discount, a retailer earns 19% profit. If the marked price is ₹2,380, find the cost price.",options:["₹1,600","₹1,700","₹1,750","₹1,800"],answer:1,explanation:"SP = 2380 × 0.85 = ₹2,023. Since SP is 119% of CP, CP = 2023/1.19 = ₹1,700."},
  {id:"pl18",level:"Advanced",topic:"Successive selling",time:115,question:"An article is sold for ₹1,200 at a profit of 20%. What would be the profit percentage if its selling price were increased by ₹100, with CP unchanged?",options:["25%","28%","30%","32%"],answer:2,explanation:"CP = 1200/1.2 = ₹1,000. New SP = ₹1,300, so profit = ₹300 and profit% = 30%."},
  {id:"pl19",level:"Advanced",topic:"Equivalent discount",time:110,question:"A shopkeeper allows two successive discounts of 20% and x%. The equivalent single discount is 32%. Find x.",options:["10%","12%","15%","18%"],answer:2,explanation:"Remaining price after both discounts is 68%. 0.8 × (1 − x/100) = 0.68. Thus 1 − x/100 = 0.85 and x = 15%."},
  {id:"pl20",level:"Advanced",topic:"Faulty weights and discount",time:120,question:"A trader marks goods at 25% above CP, gives a 10% discount and delivers only 900 g while charging for 1 kg. What is the effective profit percentage on the actual quantity delivered?",options:["20%","22.5%","25%","27.5%"],answer:2,explanation:"Take CP per kg = 100. Marked price = 125; after 10% discount, amount collected = 112.5 for 0.9 kg. Cost of 0.9 kg = 90. Profit = 22.5 on 90 = 25%."},
  {id:"pl21",level:"Advanced",topic:"Two selling prices",time:120,question:"An article is sold at 10% loss. If it were sold for ₹240 more, there would be a 10% profit. Find its cost price.",options:["₹1,000","₹1,100","₹1,200","₹1,400"],answer:2,explanation:"The change from 10% loss to 10% profit is 20% of CP. CP = 240/0.2 = ₹1,200."},
  {id:"pl22",level:"Advanced",topic:"Mixed items",time:125,question:"A trader buys 30 identical items. Five are damaged and sold at 40% loss. The remaining 25 are sold at 20% profit. Find the overall profit percentage.",options:["8%","10%","12%","14%"],answer:1,explanation:"Let CP per item = 100. Total CP = 3,000. SP = 5 × 60 + 25 × 120 = 3,300. Profit = 300/3000 × 100 = 10%."},
  {id:"pl23",level:"Advanced",topic:"Profit ratio",time:125,question:"A trader sells two articles for ₹990 each. On one he gains 10%, and on the other he loses 10%. What is the overall result?",options:["No profit no loss","1% loss","1% profit","2% loss"],answer:1,explanation:"CPs are 990/1.1 = 900 and 990/0.9 = 1,100. Total CP = 2,000; total SP = 1,980. Loss = 20/2000 × 100 = 1%."},
  {id:"pl24",level:"Advanced",topic:"Alligation-style overall rate",time:130,question:"A trader sells two items for a total of ₹3,050. On the first he gains 20%, and on the second he loses 5%. If their combined cost price is ₹2,800, what is the cost price of the first item?",options:["₹1,400","₹1,520","₹1,560","₹1,700"],answer:2,explanation:"Let first CP = x. 1.2x + 0.95(2800 − x) = 3050. Thus 0.25x = 390, so x = ₹1,560."}
];

export const profitLossModule = {
  title: "Profit & Loss",
  subject: "Quantitative Aptitude",
  description: "Master cost price, selling price, discounts, marked price and multi-step profit/loss reasoning with TCS NQT-style practice.",
  estimatedTime: "60–75 min",
  lessons: profitLossLessons,
  questions: profitLossQuestions
};
