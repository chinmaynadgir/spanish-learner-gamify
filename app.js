class SpanishApp {
    constructor() {
        this.storageKey = 'spanish-step-by-step-state-v3';
        this.xp = 0;
        this.level = 1;
        this.points = 0;
        this.reviewStep = 0;
        this.reviewState = {};
        this.lastView = 'home';
        
        // Flashcard State
        this.fcIndex = 0;
        
        // Article Match State
        this.amCurrentWord = null;

        // Adjective State
        this.adjCurrentItem = null;

        // Pronouns State
        this.pronounCurrentItem = null;

        // Ser vs Estar State
        this.seCurrentItem = null;

        // Interrogatives State
        this.intCurrentItem = null;

        // Calendar Flashcards State
        this.calIndex = 0;

        // Numbers Game State
        this.numCurrentItem = null;

        // Ch 5 Regular Verbs State
        this.ch5CurrentItem = null;

        // Ch 6 Irregular Verbs State
        this.ch6CurrentItem = null;

        // Ch 7 Future and Idioms State
        this.ch7CurrentItem = null;

        // Ch 8-10 State
        this.ch8CurrentItem = null;
        this.ch9CurrentItem = null;
        this.ch10CurrentItem = null;

        this.loadPersistedState();
        this.init();
    }

    init() {
        // Navigation Setup
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const viewId = e.currentTarget.dataset.view;
                this.switchView(viewId);
                
                document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
                e.currentTarget.classList.add('active');
            });
        });

        // Flashcards Setup
        document.getElementById('flashcard').addEventListener('click', function() {
            this.classList.toggle('flipped');
        });
        document.getElementById('fc-next').addEventListener('click', () => this.nextFlashcard());
        document.getElementById('fc-prev').addEventListener('click', () => this.prevFlashcard());
        this.loadFlashcard();

        // Article Match Setup
        document.querySelectorAll('#amOptions .option-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.checkArticleMatch(e.target));
        });
        
        // Setup Adjective Game
        document.getElementById('adjOptions').addEventListener('click', (e) => {
            if(e.target.classList.contains('option-btn')) {
                this.checkAdjectiveMatch(e.target);
            }
        });

        // Setup Pronoun Game
        document.getElementById('pronounOptions').addEventListener('click', (e) => {
            if(e.target.classList.contains('option-btn')) {
                this.checkPronounMatch(e.target);
            }
        });

        // Setup Ser vs Estar Game
        document.getElementById('seOptions').addEventListener('click', (e) => {
            if(e.target.classList.contains('option-btn')) {
                this.checkSerEstarMatch(e.target);
            }
        });

        // Setup Interrogatives Game
        document.getElementById('intOptions').addEventListener('click', (e) => {
            if(e.target.classList.contains('option-btn')) {
                this.checkIntMatch(e.target);
            }
        });

        // Calendar Flashcards Setup
        document.getElementById('calFlashcard').addEventListener('click', function() {
            this.classList.toggle('flipped');
        });
        document.getElementById('cal-next').addEventListener('click', () => this.nextCalFlashcard());
        document.getElementById('cal-prev').addEventListener('click', () => this.prevCalFlashcard());
        this.loadCalFlashcard();

        // Setup Numbers Game
        document.getElementById('numOptions').addEventListener('click', (e) => {
            if(e.target.classList.contains('option-btn')) {
                this.checkNumMatch(e.target);
            }
        });

        // Setup Chapter 5-7 Games
        document.getElementById('ch5Options').addEventListener('click', (e) => {
            if(e.target.classList.contains('option-btn')) { this.checkCh5Match(e.target); }
        });
        document.getElementById('ch6Options').addEventListener('click', (e) => {
            if(e.target.classList.contains('option-btn')) { this.checkCh6Match(e.target); }
        });
        document.getElementById('ch7Options').addEventListener('click', (e) => {
            if(e.target.classList.contains('option-btn')) { this.checkCh7Match(e.target); }
        });
        document.getElementById('ch8Options').addEventListener('click', (e) => {
            if(e.target.classList.contains('option-btn')) { this.checkCh8Match(e.target); }
        });
        document.getElementById('ch9Options').addEventListener('click', (e) => {
            if(e.target.classList.contains('option-btn')) { this.checkCh9Match(e.target); }
        });
        document.getElementById('ch10Options').addEventListener('click', (e) => {
            if(e.target.classList.contains('option-btn')) { this.checkCh10Match(e.target); }
        });

        this.updateStats();
        this.switchView(this.lastView);
    }

    switchView(viewId) {
        document.querySelectorAll('.view').forEach(v => v.classList.remove('active-view'));
        document.getElementById(viewId).classList.add('active-view');
        this.setActiveNav(viewId);
        this.lastView = viewId;
        this.savePersistedState();

        // Reset state per view
        if (viewId === 'articleMatch') this.loadArticleWord();
        if (viewId === 'adjectives') this.loadAdjectiveItem();
        if (viewId === 'pronouns') this.loadPronounItem();
        if (viewId === 'serEstar') this.loadSerEstarItem();
        if (viewId === 'interrogatives') this.loadIntItem();
        if (viewId === 'numbers') this.loadNumItem();
        if (viewId === 'ch5verbs') this.loadCh5Item();
        if (viewId === 'ch6verbs') this.loadCh6Item();
        if (viewId === 'ch7verbs') this.loadCh7Item();
        if (viewId === 'ch8adj') this.loadCh8Item();
        if (viewId === 'ch9neg') this.loadCh9Item();
        if (viewId === 'ch10obj') this.loadCh10Item();
    }

    setActiveNav(viewId) {
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.view === viewId);
        });
    }

    addReward(xpAmount, pts) {
        this.xp += xpAmount;
        this.points += pts;
        if (this.xp >= 100) {
            this.level += Math.floor(this.xp / 100);
            this.xp = this.xp % 100;
            alert("Congratulations! You've leveled up! 🎉");
        }
        this.updateStats();
    }

    updateStats() {
        document.getElementById('userLevel').innerText = this.level;
        document.getElementById('userXp').innerText = this.xp;
        document.getElementById('userPoints').innerText = this.points;
        const targetWidth = Math.min(100, this.xp) + '%';
        document.getElementById('xpFill').style.width = targetWidth;
        this.savePersistedState();
    }

    loadPersistedState() {
        try {
            const rawState = localStorage.getItem(this.storageKey);
            if (!rawState) {
                return;
            }

            const parsedState = JSON.parse(rawState);
            this.xp = parsedState.xp ?? this.xp;
            this.level = parsedState.level ?? this.level;
            this.points = parsedState.points ?? this.points;
            this.fcIndex = parsedState.fcIndex ?? this.fcIndex;
            this.calIndex = parsedState.calIndex ?? this.calIndex;
            this.reviewStep = parsedState.reviewStep ?? this.reviewStep;
            this.reviewState = parsedState.reviewState ?? {};
            this.lastView = parsedState.lastView ?? this.lastView;
        } catch (error) {
            console.warn('Could not restore saved Spanish app state.', error);
        }
    }

    savePersistedState() {
        try {
            localStorage.setItem(this.storageKey, JSON.stringify({
                xp: this.xp,
                level: this.level,
                points: this.points,
                fcIndex: this.fcIndex,
                calIndex: this.calIndex,
                reviewStep: this.reviewStep,
                reviewState: this.reviewState,
                lastView: this.lastView
            }));
        } catch (error) {
            console.warn('Could not save Spanish app state.', error);
        }
    }

    getPracticeKey(item) {
        return [
            item.span,
            item.art,
            item.noun,
            item.prompt,
            item.sentence,
            item.start,
            item.end,
            item.num,
            item.pronoun,
            item.correct,
            item.hint
        ].filter(Boolean).join('|');
    }

    getPracticeRecord(deckKey, item) {
        if (!this.reviewState[deckKey]) {
            this.reviewState[deckKey] = {};
        }

        const itemKey = this.getPracticeKey(item);
        if (!this.reviewState[deckKey][itemKey]) {
            this.reviewState[deckKey][itemKey] = {
                interval: 1,
                dueStep: 0,
                streak: 0,
                wrongs: 0
            };
        }

        return this.reviewState[deckKey][itemKey];
    }

    pickPracticeItem(deckKey, dataArray) {
        const decoratedItems = dataArray.map((item) => {
            const record = this.getPracticeRecord(deckKey, item);
            return { item, record };
        });

        const dueItems = decoratedItems.filter((entry) => entry.record.dueStep <= this.reviewStep);
        const pool = (dueItems.length > 0 ? dueItems : decoratedItems).sort((left, right) => {
            if (left.record.dueStep !== right.record.dueStep) {
                return left.record.dueStep - right.record.dueStep;
            }

            if (left.record.streak !== right.record.streak) {
                return left.record.streak - right.record.streak;
            }

            if (left.record.wrongs !== right.record.wrongs) {
                return right.record.wrongs - left.record.wrongs;
            }

            return 0;
        });

        const topPool = pool.slice(0, Math.min(3, pool.length));
        return topPool[Math.floor(Math.random() * topPool.length)].item;
    }

    recordPracticeResult(deckKey, item, wasCorrect) {
        const record = this.getPracticeRecord(deckKey, item);

        if (wasCorrect) {
            record.streak += 1;
            record.wrongs = 0;
            record.interval = Math.min(8, Math.max(1, Math.round(record.interval * 2)));
            record.dueStep = this.reviewStep + record.interval;
        } else {
            record.streak = 0;
            record.wrongs += 1;
            record.interval = 1;
            record.dueStep = this.reviewStep + 1;
        }

        this.reviewStep += 1;
        this.savePersistedState();
    }

    // --- Flashcards ---
    loadFlashcard() {
        const item = vocabData[this.fcIndex];
        const card = document.getElementById('flashcard');
        card.classList.remove('flipped');
        
        setTimeout(() => {
            document.getElementById('fc-spanish').innerText = item.art + " " + item.span;
            document.getElementById('fc-english').innerText = item.eng;
            document.getElementById('fc-gender').innerText = item.gender;
        }, 150);
    }

    nextFlashcard() {
        this.fcIndex = (this.fcIndex + 1) % vocabData.length;
        this.addReward(5, 0); // 5xp for reviewing flashcards
        this.loadFlashcard();
    }

    prevFlashcard() {
        this.fcIndex = (this.fcIndex - 1 + vocabData.length) % vocabData.length;
        this.savePersistedState();
        this.loadFlashcard();
    }

    // --- Article Match ---
    loadArticleWord() {
        this.amCurrentWord = this.pickPracticeItem('vocab', vocabData);
        document.getElementById('amWord').innerText = this.amCurrentWord.span;
        document.getElementById('amTranslation').innerText = `(${this.amCurrentWord.eng})`;
        
        // Reset styles and feedback
        document.querySelectorAll('#amOptions .option-btn').forEach(b => {
            b.classList.remove('correct', 'wrong');
            b.disabled = false;
        });
        const fb = document.getElementById('amFeedback');
        fb.className = 'feedback hidden';
    }

    checkArticleMatch(btn) {
        const selected = btn.dataset.article;
        document.querySelectorAll('#amOptions .option-btn').forEach(b => b.disabled = true);
        
        const fb = document.getElementById('amFeedback');
        fb.classList.remove('hidden');

        if (selected === this.amCurrentWord.art) {
            btn.classList.add('correct');
            fb.classList.add('success');
            fb.innerText = "¡Correcto! Excellent job.";
            this.recordPracticeResult('vocab', this.amCurrentWord, true);
            this.addReward(15, 10);
            let sc = document.getElementById('articleScore');
            sc.innerText = parseInt(sc.innerText) + 10;
            
            setTimeout(() => this.loadArticleWord(), 1500);
        } else {
            btn.classList.add('wrong');
            fb.classList.add('error');
            fb.innerText = `Incorrect. The word is ends usually identifies as ${this.amCurrentWord.gender}. It should be "${this.amCurrentWord.art} ${this.amCurrentWord.span}".`;
            this.recordPracticeResult('vocab', this.amCurrentWord, false);
            
            setTimeout(() => {
                document.querySelectorAll('#amOptions .option-btn').forEach(b => {
                    b.classList.remove('correct', 'wrong');
                    b.disabled = false;
                });
                fb.classList.add('hidden');
            }, 2500);
        }
    }

    // --- Adjective Game ---
    loadAdjectiveItem() {
        this.adjCurrentItem = this.pickPracticeItem('adjective', adjectiveData);
        
        document.getElementById('adjArticle').innerText = this.adjCurrentItem.art;
        document.getElementById('adjNoun').innerText = this.adjCurrentItem.noun;
        document.getElementById('adjHint').innerText = this.adjCurrentItem.translate;
        
        const blank = document.getElementById('adjBlank');
        blank.innerText = "____";
        blank.classList.remove('filled');

        // Reset feedback
        const fb = document.getElementById('adjFeedback');
        fb.className = 'feedback hidden';

        // Load Options
        const container = document.getElementById('adjOptions');
        container.innerHTML = '';
        
        // Randomize array
        const opts = [...this.adjCurrentItem.options].sort(() => Math.random() - 0.5);
        
        opts.forEach(opt => {
            const btn = document.createElement('button');
            btn.className = 'option-btn';
            btn.innerText = opt;
            container.appendChild(btn);
        });
    }

    checkAdjectiveMatch(btn) {
        document.querySelectorAll('#adjOptions .option-btn').forEach(b => b.disabled = true);
        const fb = document.getElementById('adjFeedback');
        fb.classList.remove('hidden');

        if (btn.innerText === this.adjCurrentItem.correct) {
            btn.classList.add('correct');
            fb.classList.add('success');
            fb.innerText = "¡Muy bien! Perfect agreement.";
            document.getElementById('adjBlank').innerText = btn.innerText;
            document.getElementById('adjBlank').classList.add('filled');
            
            this.recordPracticeResult('adjective', this.adjCurrentItem, true);
            this.addReward(20, 15);
            let sc = document.getElementById('adjScore');
            sc.innerText = parseInt(sc.innerText) + 15;

            setTimeout(() => this.loadAdjectiveItem(), 1500);
        } else {
            btn.classList.add('wrong');
            fb.classList.add('error');
            fb.innerText = `Careful! Look at the gender and number of the noun. Try again.`;
            this.recordPracticeResult('adjective', this.adjCurrentItem, false);
            
            setTimeout(() => {
                document.querySelectorAll('#adjOptions .option-btn').forEach(b => {
                    b.classList.remove('correct', 'wrong');
                    b.disabled = false;
                });
                fb.classList.add('hidden');
            }, 2000);
        }
    }

    // --- Pronouns Game ---
    loadPronounItem() {
        this.pronounCurrentItem = this.pickPracticeItem('pronoun', pronounData);
        
        document.getElementById('pronounPrompt').innerText = this.pronounCurrentItem.prompt;
        document.getElementById('pronounHint').innerText = this.pronounCurrentItem.hint;
        
        const fb = document.getElementById('pronounFeedback');
        fb.className = 'feedback hidden';

        const container = document.getElementById('pronounOptions');
        container.innerHTML = '';
        
        const opts = [...this.pronounCurrentItem.options].sort(() => Math.random() - 0.5);
        opts.forEach(opt => {
            const btn = document.createElement('button');
            btn.className = 'option-btn';
            btn.innerText = opt;
            container.appendChild(btn);
        });
    }

    checkPronounMatch(btn) {
        document.querySelectorAll('#pronounOptions .option-btn').forEach(b => b.disabled = true);
        const fb = document.getElementById('pronounFeedback');
        fb.classList.remove('hidden');

        if (btn.innerText === this.pronounCurrentItem.correct) {
            btn.classList.add('correct');
            fb.classList.add('success');
            fb.innerText = "¡Excelente!";
            this.recordPracticeResult('pronoun', this.pronounCurrentItem, true);
            this.addReward(15, 10);
            let sc = document.getElementById('pronounScore');
            sc.innerText = parseInt(sc.innerText) + 10;
            setTimeout(() => this.loadPronounItem(), 1500);
        } else {
            btn.classList.add('wrong');
            fb.classList.add('error');
            fb.innerText = `Incorrect. Look at the hint and try again.`;
            this.recordPracticeResult('pronoun', this.pronounCurrentItem, false);
            setTimeout(() => {
                document.querySelectorAll('#pronounOptions .option-btn').forEach(b => {
                    b.classList.remove('correct', 'wrong');
                    b.disabled = false;
                });
                fb.classList.add('hidden');
            }, 2000);
        }
    }

    // --- Ser vs Estar Game ---
    loadSerEstarItem() {
        this.seCurrentItem = this.pickPracticeItem('serEstar', serEstarData);
        
        document.getElementById('seSentenceStart').innerText = this.seCurrentItem.start;
        document.getElementById('seSentenceEnd').innerText = this.seCurrentItem.end;
        document.getElementById('seHint').innerText = this.seCurrentItem.hint;
        
        const blank = document.getElementById('seBlank');
        blank.innerText = "____";
        blank.classList.remove('filled');

        const fb = document.getElementById('seFeedback');
        fb.className = 'feedback hidden';

        const container = document.getElementById('seOptions');
        container.innerHTML = '';
        
        const opts = [...this.seCurrentItem.options].sort(() => Math.random() - 0.5);
        opts.forEach(opt => {
            const btn = document.createElement('button');
            btn.className = 'option-btn';
            btn.innerText = opt;
            container.appendChild(btn);
        });
    }

    checkSerEstarMatch(btn) {
        document.querySelectorAll('#seOptions .option-btn').forEach(b => b.disabled = true);
        const fb = document.getElementById('seFeedback');
        fb.classList.remove('hidden');

        if (btn.innerText === this.seCurrentItem.correct) {
            btn.classList.add('correct');
            fb.classList.add('success');
            fb.innerText = "¡Correcto!";
            
            document.getElementById('seBlank').innerText = btn.innerText;
            document.getElementById('seBlank').classList.add('filled');

            this.recordPracticeResult('serEstar', this.seCurrentItem, true);
            this.addReward(25, 20);
            let sc = document.getElementById('serEstarScore');
            sc.innerText = parseInt(sc.innerText) + 20;
            setTimeout(() => this.loadSerEstarItem(), 1500);
        } else {
            btn.classList.add('wrong');
            fb.classList.add('error');
            fb.innerText = `Not quite. Remember the rules for Ser (description/origin/event) vs Estar (location/health/condition).`;
            this.recordPracticeResult('serEstar', this.seCurrentItem, false);
            setTimeout(() => {
                document.querySelectorAll('#seOptions .option-btn').forEach(b => {
                    b.classList.remove('correct', 'wrong');
                    b.disabled = false;
                });
                fb.classList.add('hidden');
            }, 2500);
        }
    }

    // --- Interrogatives Game ---
    loadIntItem() {
        this.intCurrentItem = this.pickPracticeItem('interrogative', intData);
        
        document.getElementById('intSentence').innerText = " " + this.intCurrentItem.sentence;
        document.getElementById('intHint').innerText = this.intCurrentItem.hint;
        
        const blank = document.getElementById('intBlank');
        blank.innerText = "____";
        blank.classList.remove('filled');

        const fb = document.getElementById('intFeedback');
        fb.className = 'feedback hidden';

        const container = document.getElementById('intOptions');
        container.innerHTML = '';
        
        const opts = [...this.intCurrentItem.options].sort(() => Math.random() - 0.5);
        opts.forEach(opt => {
            const btn = document.createElement('button');
            btn.className = 'option-btn';
            btn.innerText = opt;
            container.appendChild(btn);
        });
    }

    checkIntMatch(btn) {
        document.querySelectorAll('#intOptions .option-btn').forEach(b => b.disabled = true);
        const fb = document.getElementById('intFeedback');
        fb.classList.remove('hidden');

        if (btn.innerText === this.intCurrentItem.correct) {
            btn.classList.add('correct');
            fb.classList.add('success');
            fb.innerText = "¡Muy bien!";
            
            document.getElementById('intBlank').innerText = btn.innerText;
            document.getElementById('intBlank').classList.add('filled');

            this.recordPracticeResult('interrogative', this.intCurrentItem, true);
            this.addReward(20, 15);
            let sc = document.getElementById('intScore');
            sc.innerText = parseInt(sc.innerText) + 15;
            setTimeout(() => this.loadIntItem(), 1500);
        } else {
            btn.classList.add('wrong');
            fb.classList.add('error');
            fb.innerText = `Incorrect. Look at the hint and try again.`;
            this.recordPracticeResult('interrogative', this.intCurrentItem, false);
            setTimeout(() => {
                document.querySelectorAll('#intOptions .option-btn').forEach(b => {
                    b.classList.remove('correct', 'wrong');
                    b.disabled = false;
                });
                fb.classList.add('hidden');
            }, 2000);
        }
    }

    // --- Calendar Flashcards ---
    loadCalFlashcard() {
        const item = calendarVocabData[this.calIndex];
        const card = document.getElementById('calFlashcard');
        card.classList.remove('flipped');
        
        setTimeout(() => {
            document.getElementById('cal-spanish').innerText = item.art + " " + item.span;
            document.getElementById('cal-english').innerText = item.eng;
            document.getElementById('cal-category').innerText = item.category;
        }, 150);
    }

    nextCalFlashcard() {
        this.calIndex = (this.calIndex + 1) % calendarVocabData.length;
        this.addReward(5, 0);
        this.loadCalFlashcard();
    }

    prevCalFlashcard() {
        this.calIndex = (this.calIndex - 1 + calendarVocabData.length) % calendarVocabData.length;
        this.savePersistedState();
        this.loadCalFlashcard();
    }

    // --- Numbers Game ---
    loadNumItem() {
        this.numCurrentItem = this.pickPracticeItem('numbers', numbersData);
        
        document.getElementById('numPrompt').innerText = this.numCurrentItem.num;
        
        const fb = document.getElementById('numFeedback');
        fb.className = 'feedback hidden';

        const container = document.getElementById('numOptions');
        container.innerHTML = '';
        
        const opts = [...this.numCurrentItem.options].sort(() => Math.random() - 0.5);
        opts.forEach(opt => {
            const btn = document.createElement('button');
            btn.className = 'option-btn';
            btn.innerText = opt;
            container.appendChild(btn);
        });
    }

    checkNumMatch(btn) {
        document.querySelectorAll('#numOptions .option-btn').forEach(b => b.disabled = true);
        const fb = document.getElementById('numFeedback');
        fb.classList.remove('hidden');

        if (btn.innerText === this.numCurrentItem.correct) {
            btn.classList.add('correct');
            fb.classList.add('success');
            fb.innerText = "¡Fantástico!";
            this.recordPracticeResult('numbers', this.numCurrentItem, true);
            this.addReward(15, 10);
            let sc = document.getElementById('numScore');
            sc.innerText = parseInt(sc.innerText) + 10;
            setTimeout(() => this.loadNumItem(), 1500);
        } else {
            btn.classList.add('wrong');
            fb.classList.add('error');
            fb.innerText = `Incorrect. The correct spelling is "${this.numCurrentItem.correct}".`;
            this.recordPracticeResult('numbers', this.numCurrentItem, false);
            setTimeout(() => {
                document.querySelectorAll('#numOptions .option-btn').forEach(b => {
                    b.classList.remove('correct', 'wrong');
                    b.disabled = false;
                });
                fb.classList.add('hidden');
            }, 2500);
        }
    }

    // --- Chapters 5-7 Games ---
    
    // Core game setup helper
    _loadGenericGame(dataArray, gamePrefix, uiMap, updateStateFn, practiceDeckKey = null) {
        const item = practiceDeckKey ? this.pickPracticeItem(practiceDeckKey, dataArray) : dataArray[Math.floor(Math.random() * dataArray.length)];
        updateStateFn(item);
        
        for (const [uiId, dataKey] of Object.entries(uiMap)) {
            const el = document.getElementById(uiId);
            if(el) {
                if (dataKey === 'blank') {
                    el.innerText = "____";
                    el.classList.remove('filled');
                } else {
                    el.innerText = item[dataKey] || "";
                }
            }
        }
        
        const fb = document.getElementById(gamePrefix + 'Feedback');
        fb.className = 'feedback hidden';

        const container = document.getElementById(gamePrefix + 'Options');
        container.innerHTML = '';
        
        const opts = [...item.options].sort(() => Math.random() - 0.5);
        opts.forEach(opt => {
            const btn = document.createElement('button');
            btn.className = 'option-btn';
            btn.innerText = opt;
            container.appendChild(btn);
        });
    }

    _checkGenericMatch(btn, gamePrefix, currentItem, scoreId, reloadFn, practiceDeckKey = null) {
        document.querySelectorAll(`#${gamePrefix}Options .option-btn`).forEach(b => b.disabled = true);
        const fb = document.getElementById(gamePrefix + 'Feedback');
        fb.classList.remove('hidden');

        const wasCorrect = btn.innerText === currentItem.correct;

        if (wasCorrect) {
            btn.classList.add('correct');
            fb.classList.add('success');
            fb.innerText = "¡Excelente!";
            
            const blank = document.getElementById(gamePrefix + 'Blank');
            if(blank) {
                blank.innerText = btn.innerText;
                blank.classList.add('filled');
            }

            if (practiceDeckKey) {
                this.recordPracticeResult(practiceDeckKey, currentItem, true);
            }

            this.addReward(20, 15);
            let sc = document.getElementById(scoreId);
            if(sc) sc.innerText = parseInt(sc.innerText) + 15;
            setTimeout(() => reloadFn.bind(this)(), 1500);
        } else {
            btn.classList.add('wrong');
            fb.classList.add('error');
            fb.innerText = `Incorrect. Try to review the verb rules for "${currentItem.correct}".`;
            if (practiceDeckKey) {
                this.recordPracticeResult(practiceDeckKey, currentItem, false);
            }
            setTimeout(() => {
                document.querySelectorAll(`#${gamePrefix}Options .option-btn`).forEach(b => {
                    b.classList.remove('correct', 'wrong');
                    b.disabled = false;
                });
                fb.classList.add('hidden');
            }, 2500);
        }
    }

    // Connect Ch 5
    loadCh5Item() {
        this._loadGenericGame(ch5Data, 'ch5', { 'ch5Pronoun': 'pronoun', 'ch5Hint': 'hint', 'ch5Blank': 'blank' }, (item) => this.ch5CurrentItem = item, 'ch5');
    }
    checkCh5Match(btn) {
        this._checkGenericMatch(btn, 'ch5', this.ch5CurrentItem, 'ch5Score', this.loadCh5Item, 'ch5');
    }

    // Connect Ch 6
    loadCh6Item() {
        this._loadGenericGame(ch6Data, 'ch6', { 'ch6Pronoun': 'pronoun', 'ch6Hint': 'hint', 'ch6Blank': 'blank' }, (item) => this.ch6CurrentItem = item, 'ch6');
    }
    checkCh6Match(btn) {
        this._checkGenericMatch(btn, 'ch6', this.ch6CurrentItem, 'ch6Score', this.loadCh6Item, 'ch6');
    }

    // Connect Ch 7
    loadCh7Item() {
        this._loadGenericGame(ch7Data, 'ch7', { 'ch7Start': 'start', 'ch7End': 'end', 'ch7Hint': 'hint', 'ch7Blank': 'blank' }, (item) => this.ch7CurrentItem = item, 'ch7');
    }
    checkCh7Match(btn) {
        this._checkGenericMatch(btn, 'ch7', this.ch7CurrentItem, 'ch7Score', this.loadCh7Item, 'ch7');
    }

    // Connect Ch 8
    initCh8Adj() { this.loadCh8Item(); }
    loadCh8Item() {
        this._loadGenericGame(ch8Data, 'ch8', { 'ch8Start': 'start', 'ch8End': 'end', 'ch8Hint': 'hint', 'ch8Blank': 'blank' }, (item) => this.ch8CurrentItem = item, 'ch8');
    }
    checkCh8Match(btn) {
        this._checkGenericMatch(btn, 'ch8', this.ch8CurrentItem, 'ch8Score', this.loadCh8Item, 'ch8');
    }

    // Connect Ch 9
    initCh9Neg() { this.loadCh9Item(); }
    loadCh9Item() {
        this._loadGenericGame(ch9Data, 'ch9', { 'ch9Start': 'start', 'ch9End': 'end', 'ch9Hint': 'hint', 'ch9Blank': 'blank' }, (item) => this.ch9CurrentItem = item, 'ch9');
    }
    checkCh9Match(btn) {
        this._checkGenericMatch(btn, 'ch9', this.ch9CurrentItem, 'ch9Score', this.loadCh9Item, 'ch9');
    }

    // Connect Ch 10
    initCh10Obj() { this.loadCh10Item(); }
    loadCh10Item() {
        this._loadGenericGame(ch10Data, 'ch10', { 'ch10Start': 'start', 'ch10End': 'end', 'ch10Hint': 'hint', 'ch10Blank': 'blank' }, (item) => this.ch10CurrentItem = item, 'ch10');
    }
    checkCh10Match(btn) {
        this._checkGenericMatch(btn, 'ch10', this.ch10CurrentItem, 'ch10Score', this.loadCh10Item, 'ch10');
    }
}

const app = new SpanishApp();
