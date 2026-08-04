Module.register("MMM-ScrabbleWord", {
  defaults: {
    mode: "compliment", // "wotd" (Merriam-Webster word of the day) or "compliment"
    word: "ALYSSA", // fallback shown before the first word loads
    showDefinition: true,
    showCountdown: true,
    refreshHour: 7, // local hour (0-23) the word refreshes each day
    loadingMinMs: 2000, // wotd: show "LOADING" for at least this long
    // Used only in compliment mode — one is chosen per day (deterministic).
    compliments: [
      {
        word: "ALYSSA",
        definition:
          "The most beautiful, talented, hardworking woman I've ever met. The absolute love of my life.",
        pronunciation: "uh·liss·uh",
        partOfSpeech: "noun",
      },
      {
        word: "RADIANT",
        definition: "Exactly how you look every single day.",
        pronunciation: "ray·dee·uhnt",
        partOfSpeech: "adjective",
      },
      {
        word: "BREATHTAKING",
        definition: "You. Every. Single. Day.",
        pronunciation: "breth·tay·kuhng",
        partOfSpeech: "adjective",
      },
      {
        word: "BǍOBÈI",
        definition: "我好爱你，我美丽的宝贝",
        pronunciation: "bow³·bae⁴",
        partOfSpeech: "noun",
      },
      {
        word: "TUNK",
        definition:
          "You're my tunk. I'm your tunk. We're tunkin' together forever.",
        pronunciation: "tuhn·kuh",
        partOfSpeech: "noun",
      },
      {
        word: "BRILLIANT",
        definition:
          "You are genuinely one of the smartest people I've ever had the privilege of sharing a conversation with.",
        pronunciation: "bril·ynt",
        partOfSpeech: "adjective",
      },
      {
        word: "AMBITIOUS",
        definition:
          "I genuinely believe that once you set your mind to something, you will accomplish it. I truly envy your ambition, determination, and talent.",
        pronunciation: "am·bi·shuhs",
        partOfSpeech: "adjective",
      },
      {
        word: "MOTIVATING",
        definition:
          "The progress you've made in both your hobbies and career inspires me to strive for more every day.",
        pronunciation: "mow·tuh·vay·tuhng",
        partOfSpeech: "adjective",
      },
      {
        word: "GENUINE",
        definition:
          "One of the things I love about you most is how you're unafraid to speak your mind.",
        pronunciation: "jen·yoo·uhn",
        partOfSpeech: "adjective",
      },
      {
        word: "STYLISH",
        definition:
          "Your style is so fun! I love how your style really feels like a reflection of your personality.",
        pronunciation: "stai·luhsh",
        partOfSpeech: "adjective",
      },
      {
        word: "BOUQUET",
        definition:
          "If I'm doing my job right, you should have a visual example of this word at all times.",
        pronunciation: "bow·kay",
        partOfSpeech: "noun",
      },
      {
        word: "HILARIOUS",
        definition:
          "Some of the hardest I've ever laughed has been with you. 'All my beef has friends'",
        pronunciation: "huh·leh·ree·uhs",
        partOfSpeech: "adjective",
      },
      {
        word: "LUCKY",
        definition:
          "Having or bringing good fortune, or experiencing positive outcomes that happen purely by chance. See also: Jackson Doyle - Luckiest man alive.",
        pronunciation: "luh·kee",
        partOfSpeech: "adjective",
      },
      {
        word: "CAPTIVATING",
        definition:
          "The way you light up telling a story about your day. I could listen forever.",
        pronunciation: "kap·tuh·vay·tuhng",
        partOfSpeech: "adjective",
      },
      {
        word: "GORGEOUS",
        definition:
          "See also: RADIANT, BREATHTAKING, and every photo on my phone.",
        pronunciation: "gor·juhs",
        partOfSpeech: "adjective",
      },
      {
        word: "THOUGHTFUL",
        definition:
          "You have a remarkable talent for remembering the little things and using it to give the most thoughtful gifts I've ever received.",
        pronunciation: "thawt·fl",
        partOfSpeech: "adjective",
      },
      {
        word: "RESILIENT",
        definition:
          "No matter what life throws at you, or how busy your week gets, you always persevere. It's honestly a little scary how resilient you are...",
        pronunciation: "ruh·zil·yuhnt",
        partOfSpeech: "adjective",
      },
      {
        word: "MASTERPIECE",
        definition: "A work of outstanding artistry. See also: Our son Simon.",
        pronunciation: "mas·ter·pees",
        partOfSpeech: "noun",
      },
      {
        word: "FAVORITE",
        definition:
          "You are my favorite person to be with during the easy and the hard days. My favorite person to have by my side. To laugh and cry with. Always you.",
        pronunciation: "fay·vruht",
        partOfSpeech: "adjective",
      },
      {
        word: "WEIRDO",
        definition:
          "Term of highest endearment. My favorite weird lil guy, perfectly matched with yours truly.",
        pronunciation: "weer·doh",
        partOfSpeech: "noun",
      },
      {
        word: "MĚILÌ",
        definition: "美丽 - 'beautiful'. 就是你.",
        pronunciation: "may³·lee⁴",
        partOfSpeech: "adjective",
      },
      {
        word: "FEARLESS",
        definition:
          "You're never afraid to try something new. Even when that results in ordering disappointing food, you don't let that deter you.",
        pronunciation: "feer·luhs",
        partOfSpeech: "adjective",
      },
      {
        word: "STUNNING",
        definition:
          "Causing momentary loss of speech. Occurs every time you walk out ready to go.",
        pronunciation: "stuh·nuhng",
        partOfSpeech: "adjective",
      },
      {
        word: "MUSE",
        definition:
          "The reason behind every romantic thing I've ever done or will ever do.",
        pronunciation: "myooz",
        partOfSpeech: "noun",
      },
      {
        word: "NǙSHÉN",
        definition:
          "女神 - 'goddess, muse, diva'. No further definition required.",
        pronunciation: "nyoo³·shen²",
        partOfSpeech: "noun",
      },
    ],
  },

  start: function () {
    this.word = null;
    this.pronunciation = null;
    this.partOfSpeech = null;
    this.definition = null;
    this.countdownEl = null;
    this.loading = false;

    this.load(); // fetch / pick the first word
    this.scheduleRefresh(); // swap the word each day at refreshHour

    // Tick the on-screen countdown once a second. This only rewrites the
    // countdown's text — it does NOT rebuild the tiles, so it's cheap and
    // won't disturb the rest of the display.
    if (this.config.showCountdown) {
      this.countdownTimer = setInterval(() => {
        if (this.countdownEl) {
          this.countdownEl.textContent = this.countdownText();
        }
      }, 1000);
    }
  },

  // Load the current word, branching on mode.
  load: function () {
    if (this.config.mode === "compliment") {
      const pick = this.pickCompliment();
      this.word = pick ? pick.word : this.config.word;
      this.pronunciation = pick ? pick.pronunciation : null;
      this.partOfSpeech = pick ? pick.partOfSpeech : null;
      this.definition = pick ? pick.definition : null;
      this.updateDom();
    } else {
      // wotd — show LOADING immediately, then ask node_helper for the feed.
      this.loading = true;
      this.loadStartTime = Date.now();
      this.updateDom();
      this.sendSocketNotification("SCRABBLE_GET_WORD", this.config);
    }
  },

  socketNotificationReceived: function (notification, payload) {
    if (notification === "SCRABBLE_WORD") {
      // Keep LOADING up for at least loadingMinMs, even if the fetch was fast.
      const remaining = Math.max(
        0,
        this.config.loadingMinMs - (Date.now() - this.loadStartTime),
      );
      setTimeout(() => {
        this.word = payload.word;
        this.pronunciation = payload.pronunciation;
        this.partOfSpeech = payload.partOfSpeech;
        this.definition = payload.definition;
        this.loading = false;
        this.updateDom();
      }, remaining);
    } else if (notification === "SCRABBLE_ERROR") {
      Log.error("MMM-ScrabbleWord: " + payload);
    }
  },

  // --- Compliment mode: one per day, deterministic ---
  pickCompliment: function () {
    // Skip incomplete entries (e.g. the empty template row) so the daily pick
    // never lands on a blank.
    const list = (this.config.compliments || []).filter((c) => c && c.word);
    if (!list.length) return null;
    return list[this.logicalDayNumber() % list.length];
  },

  // A day counter that rolls over at refreshHour, so the daily pick changes at
  // the same moment as the scheduled refresh (and is stable across reboots).
  logicalDayNumber: function () {
    const d = new Date();
    if (d.getHours() < this.config.refreshHour) {
      d.setDate(d.getDate() - 1); // before the refresh hour → still "yesterday"
    }
    d.setHours(0, 0, 0, 0);
    return Math.round(d.getTime() / 86400000);
  },

  // --- Daily refresh scheduling ---
  scheduleRefresh: function () {
    clearTimeout(this.refreshTimer);
    this.refreshTimer = setTimeout(() => {
      this.load();
      this.scheduleRefresh(); // re-arm for the next day
    }, this.msUntilRefresh());
  },

  msUntilRefresh: function () {
    const now = new Date();
    const next = new Date(now);
    next.setHours(this.config.refreshHour, 0, 0, 0);
    if (next <= now) next.setDate(next.getDate() + 1);
    return next - now;
  },

  countdownText: function () {
    const totalSec = Math.max(0, Math.floor(this.msUntilRefresh() / 1000));
    const h = Math.floor(totalSec / 3600);
    const m = Math.floor((totalSec % 3600) / 60);
    const s = totalSec % 60;
    return `NEW WORD IN ${h}h ${m}m ${s}s`;
  },

  getStyles: function () {
    return [this.file("css/MMM-ScrabbleWord.css")];
  },

  getDom: function () {
    const word = this.loading ? "LOADING" : this.word || this.config.word;

    const wrapper = document.createElement("div");
    wrapper.className = "wrapper";

    // Countdown to the next daily refresh — placed ABOVE the word.
    this.countdownEl = null;
    if (this.config.showCountdown) {
      const countdown = document.createElement("div");
      countdown.className = "countdown";
      countdown.textContent = this.countdownText();
      wrapper.appendChild(countdown);
      this.countdownEl = countdown; // the ticking timer rewrites this element
    }

    wrapper.appendChild(this.renderTiles(word));

    // Definition block — only when not loading, the flag is on, AND we have one.
    if (!this.loading && this.config.showDefinition && this.definition) {
      const definition = document.createElement("div");
      definition.className = "definition";

      // Meta line: pronunciation + part of speech (wotd mode only).
      if (this.pronunciation || this.partOfSpeech) {
        const meta = document.createElement("div");
        meta.className = "defMeta";

        if (this.pronunciation) {
          const pron = document.createElement("span");
          pron.className = "pronunciation";
          pron.textContent = this.pronunciation;
          meta.appendChild(pron);
        }
        if (this.partOfSpeech) {
          const pos = document.createElement("span");
          pos.className = "pos";
          pos.textContent = this.partOfSpeech;
          meta.appendChild(pos);
        }
        definition.appendChild(meta);
      }

      const defText = document.createElement("div");
      defText.className = "definitionText";
      defText.textContent = this.definition;
      definition.appendChild(defText);

      wrapper.appendChild(definition);
    }

    return wrapper;
  },

  renderTiles: function (word) {
    const wordContainer = document.createElement("div");
    wordContainer.className = "wordContainer";

    word
      .toUpperCase()
      .split("")
      .forEach((char, i) => {
        const tile = document.createElement("div");
        tile.className = "tile";
        tile.style.animationDelay = `${i * 60}ms`; // stagger the flip-in
        wordContainer.appendChild(tile);

        const letter = document.createElement("div");
        letter.className = "letter";
        letter.textContent = char;
        tile.appendChild(letter);

        const score = document.createElement("div");
        score.className = "score";
        score.textContent = this.getScore(char);
        tile.appendChild(score);
      });

    return wordContainer;
  },

  scoreMap: {
    A: 1,
    E: 1,
    I: 1,
    O: 1,
    U: 1,
    L: 1,
    N: 1,
    S: 1,
    T: 1,
    R: 1,
    D: 2,
    G: 2,
    B: 3,
    C: 3,
    M: 3,
    P: 3,
    F: 4,
    H: 4,
    V: 4,
    W: 4,
    Y: 4,
    K: 5,
    J: 8,
    X: 8,
    Q: 10,
    Z: 10,
  },

  getScore: function (letter) {
    return this.scoreMap[String(letter).toUpperCase()] ?? 0;
  },
});
