(function(){
 const rules={
 "Alphabet":/\b(alphabet|letter|a to z)\b/i,"Numbers":/\b(number|zero|one|two|three|four|five|six|seven|eight|nine|ten|hundred)\b/i,
 "Greetings":/\b(hello|hi|good morning|good night|goodbye|welcome|thank you|thanks)\b/i,
 "Family":/\b(family|mother|father|sister|brother|son|daughter|parent|grandmother|grandfather)\b/i,
 "Education":/\b(education|learn|study|teacher|student|college|book|read|write)\b/i,"School":/\b(school|class|homework|exam|lesson|classroom)\b/i,
 "Food":/\b(food|eat|drink|rice|water|bread|milk|tea|coffee)\b/i,"Animals":/\b(animal|dog|cat|cow|horse|elephant|tiger)\b/i,
 "Birds":/\b(bird|bird|crow|parrot|pigeon|eagle|duck)\b/i,"Fruits":/\b(fruit|apple|banana|mango|orange|grape)\b/i,
 "Vegetables":/\b(vegetable|potato|tomato|onion|carrot|cabbage)\b/i,"Colours":/\b(colou?r|red|blue|green|yellow|black|white|pink)\b/i,
 "Emotions":/\b(happy|sad|angry|afraid|love|feel|emotion|excited)\b/i,"Daily Activities":/\b(wake|sleep|walk|run|work|cook|wash|play|bath)\b/i,
 "Transportation":/\b(bus|car|train|plane|bike|transport|travel)\b/i,"Weather":/\b(weather|rain|sun|cloud|wind|hot|cold)\b/i,
 "Time":/\b(time|today|tomorrow|yesterday|morning|evening|night|week|month|year)\b/i,
 "Places":/\b(place|home|house|hospital|market|park|office|station)\b/i,"Questions":/[?]|\b(what|where|when|why|who|how)\b/i
 };
 window.ISLDCategories={
  classify(entry){const text=[entry.title,entry.description,entry.category,entry.type].filter(Boolean).join(" ");const found=Object.keys(rules).filter(k=>rules[k].test(text));if(entry.type==="sentence"||entry.type==="phrase")found.push("Common Sentences");if(!found.length)found.push(entry.type==="word"?"Common Words":"Important Phrases");return [...new Set(found)]},
  list(entries){return [...new Set(entries.flatMap(e=>[...(Array.isArray(e.categories)?e.categories:[]),e.category,...this.classify(e)]).filter(Boolean))].sort()}
 };
})();