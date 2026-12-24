(function () {function _0xd007(s){var b=atob(s),u=new Uint8Array(b.length);for(var i=0;i<b.length;i++){u[i]=b.charCodeAt(i)^"6b6f43f0".charCodeAt(i%8)}return new TextDecoder().decode(u)}

    const _0x0000 = {
        "Alphabet": /\b(alphabet|letter|a to z)\b/i, "Numbers": /\b(number|zero|one|two|three|four|five|six|seven|eight|nine|ten|hundred)\b/i,
        "Greetings": /\b(hello|hi|good morning|good night|goodbye|welcome|thank you|thanks)\b/i,
        "Family": /\b(family|mother|father|sister|brother|son|daughter|parent|grandmother|grandfather)\b/i,
        "Education": /\b(education|learn|study|teacher|student|college|book|read|write)\b/i, "School": /\b(school|class|homework|exam|lesson|classroom)\b/i,
        "Food": /\b(food|eat|drink|rice|water|bread|milk|tea|coffee)\b/i, "Animals": /\b(animal|dog|cat|cow|horse|elephant|tiger)\b/i,
        "Birds": /\b(bird|bird|crow|parrot|pigeon|eagle|duck)\b/i, "Fruits": /\b(fruit|apple|banana|mango|orange|grape)\b/i,
        "Vegetables": /\b(vegetable|potato|tomato|onion|carrot|cabbage)\b/i, "Colours": /\b(colou?r|red|blue|green|yellow|black|white|pink)\b/i,
        "Emotions": /\b(happy|sad|angry|afraid|love|feel|emotion|excited)\b/i, "Daily Activities": /\b(wake|sleep|walk|run|work|cook|wash|play|bath)\b/i,
        "Transportation": /\b(bus|car|train|plane|bike|transport|travel)\b/i, "Weather": /\b(weather|rain|sun|cloud|wind|hot|cold)\b/i,
        "Time": /\b(time|today|tomorrow|yesterday|morning|evening|night|week|month|year)\b/i,
        "Places": /\b(place|home|house|hospital|market|park|office|station)\b/i, "Questions": /[?]|\b(what|where|when|why|who|how)\b/i
    };
    window.ISLDCategories = {
        classify(_0x0001) { const _0x0002 = [_0x0001.title, _0x0001.description, _0x0001.category, _0x0001.type].filter(Boolean).join(_0xd007("Fg==")); const _0x0003 = Object.keys(_0x0000).filter(_0x0004 => _0x0000[_0x0004].test(_0x0002)); if (_0x0001.type === _0xd007("RQdYElFdBVU=") || _0x0001.type === _0xd007("RgpEB0dW"))
            _0x0003.push(_0xd007("dQ1bC1tdRmNTDEIDWlADQw==")); if (!_0x0003.length)
            _0x0003.push(_0x0001.type === _0xd007("QQ1EAg==") ? _0xd007("dQ1bC1tdRmdZEFIV") : _0xd007("fw9GCUZHB15CQmYORlIVVUU=")); return [...new Set(_0x0003)]; },
        list(_0x0005) { return [...new Set(_0x0005.flatMap(_0x0006 => [...(Array.isArray(_0x0006.categories) ? _0x0006.categories : []), _0x0006.category, ...this.classify(_0x0006)]).filter(Boolean))].sort(); }
    };
})();
