// JSOdyssey Main Application Controller

const App = {
    // Current application state backed by localStorage
    state: {
        xp: 0,
        level: 1,
        completedLessons: [],
        quizzesPassed: 0,
        challengesBeaten: [],
        unlockedBadges: [],
        activeLessonId: "l1_1",
        activeChallengeId: "c1",
        theme: "dark",
        quizStreak: 0
    },

    // UI Cache references
    ui: {
        tabs: {},
        panels: {},
        headerTitle: null,
        headerBreadcrumb: null,
        themeBtns: {}
    },

    init: function() {
        this.loadState();
        this.cacheDom();
        this.bindGlobalEvents();
        this.applyTheme(this.state.theme);
        
        // Render initial UI elements
        this.renderSidebarProfile();
        this.renderDashboard();
        this.renderLessonsNav();
        this.renderLessonContent();
        this.renderChallengeList();
        this.renderChallengeWorkspace();
        
        // Init Sub-Modules
        window.ArrayVisualizer.init();
        window.ScopeVisualizer.init();
        
        this.setupPlayground();
    },

    loadState: function() {
        const saved = localStorage.getItem("js_odyssey_state");
        if (saved) {
            try {
                this.state = { ...this.state, ...JSON.parse(saved) };
            } catch (e) {
                console.error("Error parsing profile state:", e);
            }
        }
    },

    saveState: function() {
        localStorage.setItem("js_odyssey_state", JSON.stringify(this.state));
        this.renderSidebarProfile();
    },

    cacheDom: function() {
        // Find all navigation tab triggers
        document.querySelectorAll(".nav-item").forEach(item => {
            const tabName = item.getAttribute("data-tab");
            this.ui.tabs[tabName] = item;
            this.ui.panels[tabName] = document.getElementById(`panel-${tabName}`);
        });

        this.ui.headerTitle = document.getElementById("header-title");
        this.ui.headerBreadcrumb = document.getElementById("header-breadcrumb");

        // Theme buttons
        this.ui.themeBtns.dark = document.getElementById("theme-btn-dark");
        this.ui.themeBtns.cyberpunk = document.getElementById("theme-btn-cyberpunk");
        this.ui.themeBtns.aurora = document.getElementById("theme-btn-aurora");
    },

    bindGlobalEvents: function() {
        // Tab routing navigation
        Object.keys(this.ui.tabs).forEach(tabName => {
            this.ui.tabs[tabName].querySelector("button").addEventListener("click", () => {
                this.switchTab(tabName);
            });
        });

        // Theme control triggers
        Object.keys(this.ui.themeBtns).forEach(themeKey => {
            const btn = this.ui.themeBtns[themeKey];
            if (btn) {
                btn.addEventListener("click", () => {
                    const themeVal = btn.getAttribute("data-theme-val");
                    this.applyTheme(themeVal);
                });
            }
        });

        // Dashboard CTA action
        const dtaBtn = document.getElementById("dashboard-cta-btn");
        if (dtaBtn) {
            dtaBtn.addEventListener("click", () => {
                this.switchTab("lessons");
            });
        }
    },

    switchTab: function(tabName) {
        // Toggle active navigation links
        Object.keys(this.ui.tabs).forEach(name => {
            this.ui.tabs[name].classList.remove("active");
            this.ui.panels[name].classList.remove("active");
        });

        this.ui.tabs[tabName].classList.add("active");
        this.ui.panels[tabName].classList.add("active");

        // Update top bar breadcrumbs
        this.ui.headerTitle.textContent = tabName.charAt(0).toUpperCase() + tabName.slice(1);
        this.ui.headerBreadcrumb.textContent = "JSOdyssey";

        // Specific actions when entering tabs
        if (tabName === "dashboard") {
            this.renderDashboard();
        } else if (tabName === "lessons") {
            this.renderLessonContent();
        } else if (tabName === "challenges") {
            this.renderChallengeWorkspace();
        }
    },

    applyTheme: function(theme) {
        document.documentElement.setAttribute("data-theme", theme);
        this.state.theme = theme;
        this.saveState();

        // Update themes button styling state
        Object.keys(this.ui.themeBtns).forEach(key => {
            const btn = this.ui.themeBtns[key];
            if (btn) {
                if (btn.getAttribute("data-theme-val") === theme) {
                    btn.classList.add("active");
                } else {
                    btn.classList.remove("active");
                }
            }
        });
    },

    // --- XP & REWARDS CONTROLLER ---
    addXp: function(amount) {
        this.state.xp += amount;
        
        // Calculate Level Ascent
        const oldLevel = this.state.level;
        const newLevel = Math.floor(this.state.xp / 100) + 1;
        
        if (newLevel > oldLevel) {
            this.state.level = newLevel;
            this.triggerLevelUpEffects(newLevel);
        }

        this.saveState();
        this.renderSidebarProfile();
    },

    getLevelTitle: function(lvl) {
        if (lvl === 1) return "Syntax Scout";
        if (lvl === 2) return "Loop Legend";
        if (lvl === 3) return "DOM Doctor";
        if (lvl === 4) return "Function Wizard";
        return "Odyssey Master";
    },

    renderSidebarProfile: function() {
        const xpForCurrentLvl = (this.state.level - 1) * 100;
        const xpForNextLvl = this.state.level * 100;
        const relativeXp = this.state.xp - xpForCurrentLvl;
        const percent = Math.min(100, Math.max(0, (relativeXp / 100) * 100));

        const fillEl = document.getElementById("sidebar-xp-fill");
        if (fillEl) fillEl.style.width = `${percent}%`;

        const xpTxt = document.getElementById("sidebar-xp-text");
        if (xpTxt) xpTxt.textContent = `${this.state.xp} XP`;

        const xpNextTxt = document.getElementById("sidebar-xp-next");
        if (xpNextTxt) xpNextTxt.textContent = `${xpForNextLvl} XP`;

        const nameTxt = document.getElementById("sidebar-username");
        if (nameTxt) nameTxt.textContent = "Explorer";

        const levelTxt = document.getElementById("sidebar-level");
        if (levelTxt) {
            levelTxt.textContent = `Lvl ${this.state.level} - ${this.getLevelTitle(this.state.level)}`;
        }
    },

    triggerLevelUpEffects: function(newLvl) {
        this.unlockBadge("badge_level_up");
        this.showAchievementToast("⭐", "Level Ascended!", `You reached Level ${newLvl} - ${this.getLevelTitle(newLvl)}!`);
    },

    unlockBadge: function(badgeId) {
        if (this.state.unlockedBadges.includes(badgeId)) return;
        
        this.state.unlockedBadges.push(badgeId);
        this.saveState();
        
        // Show Badge Pop Toast notification
        const badge = window.BADGES.find(b => b.id === badgeId);
        if (badge) {
            this.showAchievementToast(badge.icon, "Achievement Unlocked!", `${badge.name}: ${badge.desc}`);
        }
    },

    showAchievementToast: function(icon, title, desc) {
        const container = document.getElementById("achievement-toast-container");
        if (!container) return;

        const toast = document.createElement("div");
        toast.className = "badge-toast";
        toast.innerHTML = `
            <div class="badge-toast-icon">${icon}</div>
            <div class="badge-toast-details">
                <h5>${title}</h5>
                <p>${desc}</p>
            </div>
        `;
        
        container.appendChild(toast);
        
        // Auto remove element after animation completes
        setTimeout(() => {
            toast.remove();
        }, 5000);
    },

    // --- DASHBOARD DISPLAY RENDERER ---
    renderDashboard: function() {
        // Metrics Counters
        const xpCount = document.getElementById("stat-xp");
        if (xpCount) xpCount.textContent = this.state.xp;

        // Count total completed lessons
        const totalLessonsCount = window.COURSES.reduce((acc, ch) => acc + ch.lessons.length, 0);
        const lessonsCount = document.getElementById("stat-lessons");
        if (lessonsCount) {
            lessonsCount.textContent = `${this.state.completedLessons.length}/${totalLessonsCount}`;
        }

        const quizCount = document.getElementById("stat-quizzes");
        if (quizCount) quizCount.textContent = this.state.quizzesPassed;

        const challengeCount = document.getElementById("stat-challenges");
        if (challengeCount) challengeCount.textContent = `${this.state.challengesBeaten.length}/${window.CHALLENGES.length}`;

        // Render Badges list
        const badgesContainer = document.getElementById("dashboard-badges-container");
        if (badgesContainer) {
            badgesContainer.innerHTML = "";
            window.BADGES.forEach(badge => {
                const isUnlocked = this.state.unlockedBadges.includes(badge.id);
                
                const item = document.createElement("div");
                item.className = `badge-item ${isUnlocked ? 'unlocked' : ''}`;
                item.title = badge.desc;
                item.innerHTML = `
                    <div class="badge-icon">${badge.icon}</div>
                    <div class="badge-name">${badge.name}</div>
                `;
                badgesContainer.appendChild(item);
            });
        }

        // Render curriculum outline roadmap card
        const currList = document.getElementById("dashboard-curriculum-list");
        if (currList) {
            currList.innerHTML = "";
            window.COURSES.forEach(ch => {
                // Calculate completion percent
                const chLessons = ch.lessons.map(l => l.lessonId);
                const completedCount = chLessons.filter(id => this.state.completedLessons.includes(id)).length;
                const percent = Math.round((completedCount / chLessons.length) * 100);

                const card = document.createElement("div");
                card.className = "curriculum-chapter-card";
                card.innerHTML = `
                    <div class="chapter-info">
                        <span class="chapter-num">${ch.chapterNum}</span>
                        <span class="chapter-name">${ch.chapterTitle}</span>
                        <span class="chapter-stats">${completedCount} of ${ch.lessons.length} complete (${percent}%)</span>
                    </div>
                    <button class="btn-outline" style="padding: 0.5rem 1rem; font-size:0.8rem;" onclick="App.jumpToLesson('${ch.lessons[0].lessonId}')">
                        Study Chapter
                    </button>
                `;
                currList.appendChild(card);
            });
        }
    },

    jumpToLesson: function(lessonId) {
        this.state.activeLessonId = lessonId;
        this.switchTab("lessons");
    },

    // --- INTERACTIVE LESSONS VIEW CONTROLLER ---
    renderLessonsNav: function() {
        const tree = document.getElementById("lessons-navigation-tree");
        if (!tree) return;

        tree.innerHTML = "";
        window.COURSES.forEach(ch => {
            const group = document.createElement("div");
            group.className = "nav-chapter-group";

            const title = document.createElement("div");
            title.className = "nav-chapter-title";
            title.textContent = ch.chapterTitle;
            group.appendChild(title);

            ch.lessons.forEach(l => {
                const isCompleted = this.state.completedLessons.includes(l.lessonId);
                const isActive = this.state.activeLessonId === l.lessonId;
                
                const btn = document.createElement("button");
                btn.className = `lesson-tree-item ${isActive ? 'active' : ''} ${isCompleted ? 'completed' : ''}`;
                btn.innerHTML = `
                    <span>${l.title}</span>
                    <span class="lesson-status-icon">${isCompleted ? '✓' : '○'}</span>
                `;
                btn.addEventListener("click", () => {
                    this.state.activeLessonId = l.lessonId;
                    this.renderLessonsNav();
                    this.renderLessonContent();
                });
                group.appendChild(btn);
            });

            tree.appendChild(group);
        });
    },

    getActiveLesson: function() {
        for (const ch of window.COURSES) {
            const found = ch.lessons.find(l => l.lessonId === this.state.activeLessonId);
            if (found) return { chapter: ch, lesson: found };
        }
        return { chapter: window.COURSES[0], lesson: window.COURSES[0].lessons[0] };
    },

    renderLessonContent: function() {
        const { chapter, lesson } = this.getActiveLesson();
        if (!lesson) return;

        // Set breadcrumbs & titles
        const crumb = document.getElementById("lesson-active-chapter");
        const title = document.getElementById("lesson-active-title");
        const body = document.getElementById("lesson-active-body");
        const xpBadge = document.getElementById("lesson-xp-badge");

        if (crumb) crumb.textContent = `${chapter.chapterNum} • ${chapter.chapterTitle}`;
        if (title) title.textContent = lesson.title;
        if (xpBadge) xpBadge.textContent = `+${lesson.xpReward} XP`;

        // Render lesson html content body
        if (body) {
            body.innerHTML = lesson.content;
            
            // Append visual code example with dynamic "Try it in sandbox" triggers
            if (lesson.codeExample) {
                const container = document.createElement("div");
                container.className = "code-example-container";
                container.innerHTML = `
                    <div class="code-header">
                        <span class="code-title">${lesson.codeExample.title}</span>
                        <button class="code-btn-run" onclick="App.loadExampleToPlayground(\`${encodeURIComponent(lesson.codeExample.code)}\`)">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5" stroke="currentColor" style="width:14px;height:14px;">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M17.25 6.75L22.5 12l-17.25 10.5V3" />
                            </svg>
                            Try in Sandbox
                        </button>
                    </div>
                    <pre class="code-block"><code>${this.escapeHtml(lesson.codeExample.code)}</code></pre>
                `;
                body.appendChild(container);
            }
        }

        // Render inline quiz block
        this.renderQuiz(lesson);

        // Update Prev/Next buttons state
        this.updateLessonNavigationButtons();
    },

    escapeHtml: function(text) {
        return text
             .replace(/&/g, "&amp;")
             .replace(/</g, "&lt;")
             .replace(/>/g, "&gt;")
             .replace(/"/g, "&quot;")
             .replace(/'/g, "&#039;");
    },

    loadExampleToPlayground: function(encodedCode) {
        const decoded = decodeURIComponent(encodedCode);
        const playgroundTextarea = document.getElementById("playground-editor");
        if (playgroundTextarea) {
            playgroundTextarea.value = decoded;
        }
        this.switchTab("playground");
        this.showAchievementToast("💻", "Code Loaded!", "Snippet loaded into your Code Playground workspace.");
    },

    renderQuiz: function(lesson) {
        const quizContainer = document.getElementById("lesson-quiz-container");
        const quizQ = document.getElementById("quiz-question-text");
        const optionsWrapper = document.getElementById("quiz-options-wrapper");
        const feedback = document.getElementById("quiz-feedback-box");

        if (!quizContainer || !lesson.quiz) return;

        // Reset display
        feedback.className = "quiz-feedback";
        feedback.style.display = "none";
        
        quizQ.textContent = lesson.quiz.question;
        optionsWrapper.innerHTML = "";

        lesson.quiz.options.forEach((opt, idx) => {
            const btn = document.createElement("button");
            btn.className = "quiz-option";
            btn.textContent = opt;
            
            // Check if user already completed this lesson to auto-show answers
            const isLessonCompleted = this.state.completedLessons.includes(lesson.lessonId);
            if (isLessonCompleted && idx === lesson.quiz.correctAnswer) {
                btn.classList.add("correct");
            }

            btn.addEventListener("click", () => {
                if (isLessonCompleted || btn.classList.contains("correct") || btn.classList.contains("incorrect")) return;
                
                // Validate selection
                const isCorrect = idx === lesson.quiz.correctAnswer;
                
                // De-highlight other options
                optionsWrapper.querySelectorAll(".quiz-option").forEach(b => {
                    b.classList.remove("selected", "correct", "incorrect");
                });

                if (isCorrect) {
                    btn.classList.add("correct");
                    feedback.className = "quiz-feedback success";
                    feedback.style.display = "flex";
                    feedback.innerHTML = `<span>🎉 Correct! ${lesson.quiz.explanation}</span>`;
                    
                    // Award XP and flag completed lesson
                    this.state.quizzesPassed++;
                    this.state.quizStreak++;
                    this.state.completedLessons.push(lesson.lessonId);
                    this.addXp(lesson.xpReward);
                    
                    // Triggers
                    if (this.state.quizStreak === 3) {
                        this.unlockBadge("badge_quiz_master");
                    }
                    this.unlockBadge("badge_start");
                    
                    this.saveState();
                    this.renderLessonsNav();
                } else {
                    btn.classList.add("incorrect");
                    feedback.className = "quiz-feedback error";
                    feedback.style.display = "flex";
                    feedback.innerHTML = `<span>❌ Incorrect. Try again!</span>`;
                    
                    // Reset streak
                    this.state.quizStreak = 0;
                    this.saveState();
                }
            });

            optionsWrapper.appendChild(btn);
        });
    },

    updateLessonNavigationButtons: function() {
        const { chapter, lesson } = this.getActiveLesson();
        
        // Find flat indices of all lessons
        const allLessons = [];
        window.COURSES.forEach(ch => {
            ch.lessons.forEach(l => {
                allLessons.push(l.lessonId);
            });
        });

        const currentIdx = allLessons.indexOf(lesson.lessonId);
        
        // Prev button control
        const btnPrev = document.getElementById("lesson-btn-prev");
        if (btnPrev) {
            if (currentIdx === 0) {
                btnPrev.setAttribute("disabled", "true");
                btnPrev.style.opacity = "0.5";
            } else {
                btnPrev.removeAttribute("disabled");
                btnPrev.style.opacity = "1";
                
                // Clear existing listeners
                const newBtn = btnPrev.cloneNode(true);
                btnPrev.parentNode.replaceChild(newBtn, btnPrev);
                newBtn.addEventListener("click", () => {
                    this.state.activeLessonId = allLessons[currentIdx - 1];
                    this.renderLessonsNav();
                    this.renderLessonContent();
                });
            }
        }

        // Next button control
        const btnNext = document.getElementById("lesson-btn-next");
        if (btnNext) {
            if (currentIdx === allLessons.length - 1) {
                btnNext.textContent = "Finish Odyssey";
                
                const newBtn = btnNext.cloneNode(true);
                btnNext.parentNode.replaceChild(newBtn, btnNext);
                newBtn.addEventListener("click", () => {
                    this.switchTab("dashboard");
                    this.showAchievementToast("🏆", "Congratulations!", "You completed all interactive JSOdyssey lessons!");
                });
            } else {
                btnNext.innerHTML = `Next Lesson <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" style="width:16px;height:16px;"><path stroke-linecap="round" stroke-linejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" /></svg>`;
                
                const newBtn = btnNext.cloneNode(true);
                btnNext.parentNode.replaceChild(newBtn, btnNext);
                newBtn.addEventListener("click", () => {
                    this.state.activeLessonId = allLessons[currentIdx + 1];
                    this.renderLessonsNav();
                    this.renderLessonContent();
                });
            }
        }
    },

    // --- CODE PLAYGROUND SANDBOX WORKSPACE ---
    setupPlayground: function() {
        const btnRun = document.getElementById("playground-btn-run");
        const btnClear = document.getElementById("playground-btn-clear");
        const editor = document.getElementById("playground-editor");
        const selectTemplate = document.getElementById("playground-template-select");
        const consoleOutput = document.getElementById("playground-console-output");
        const execTimeText = document.getElementById("playground-exec-time");

        // Templates Dictionary
        const templates = {
            hello: `// Declaring a message variable\nlet message = "Hello, World!";\nconsole.log("Output:", message);\n\nconst greet = (user) => "Welcome " + user;\nconsole.log(greet("Explorer"));`,
            math: `// Demonstrating common Math functions and operators\nlet sideA = 3;\nlet sideB = 4;\n\n// Calculate hypotenuse using Pythagorean theorem: sqrt(a^2 + b^2)\nlet hypotenuse = Math.sqrt(Math.pow(sideA, 2) + Math.pow(sideB, 2));\nconsole.log("Hypotenuse of triangle with sides 3 and 4 is:", hypotenuse);\n\n// Generate random numbers\nlet randomVal = Math.random();\nconsole.log("Random decimal (0 to 1):", randomVal);\nconsole.log("Random integer (1 to 100):", Math.floor(randomVal * 100) + 1);\nconsole.log("Rounding 9.6 down:", Math.floor(9.6));\nconsole.log("Rounding 9.2 up:", Math.ceil(9.2));`,
            loops: `// Print even numbers from 1 to 10\nconsole.log("Tracing Even Numbers:");\nfor (let i = 1; i <= 10; i++) {\n    if (i % 2 === 0) {\n        console.log("Even number found:", i);\n    }\n}`,
            patterns: `// Drawing nested loop star patterns\nlet rows = 5;\nconsole.log("--- Nested Star Triangle Pattern ---");\nfor (let i = 1; i <= rows; i++) {\n    let pattern = "";\n    for (let j = 1; j <= i; j++) {\n        pattern += "* ";\n    }\n    console.log(pattern);\n}\n\nconsole.log("--- Nested Number Pyramid Pattern ---");\nfor (let i = 1; i <= 4; i++) {\n    let pattern = "";\n    for (let j = 1; j <= i; j++) {\n        pattern += j + " ";\n    }\n    console.log(pattern);\n}`,
            factorial: `// Calculate factorial of a number recursively\nfunction factorial(n) {\n    if (n <= 1) return 1;\n    return n * factorial(n - 1);\n}\n\nconsole.log("Factorial of 5 is:", factorial(5));\nconsole.log("Factorial of 8 is:", factorial(8));`,
            array: `// Map & Filter methods\nlet numbers = [5, 12, 8, 130, 44];\nconsole.log("Original Numbers:", numbers);\n\n// Double values\nlet doubled = numbers.map(x => x * 2);\nconsole.log("Doubled:", doubled);\n\n// Filter values > 20\nlet overTwenty = numbers.filter(x => x > 20);\nconsole.log("Over 20:", overTwenty);`
        };

        if (selectTemplate && editor) {
            selectTemplate.addEventListener("change", () => {
                const selected = selectTemplate.value;
                if (templates[selected]) {
                    editor.value = templates[selected];
                }
            });
        }

        if (btnClear && consoleOutput) {
            btnClear.addEventListener("click", () => {
                consoleOutput.innerHTML = `<div class="console-line"><span class="console-timestamp">[System]</span><span class="console-log-result">Console cleared.</span></div>`;
            });
        }

        if (btnRun && editor && consoleOutput && execTimeText) {
            btnRun.addEventListener("click", () => {
                const code = editor.value;
                const result = window.Sandbox.run(code);
                
                execTimeText.textContent = `${result.executionTime} ms`;

                // Add log indicators to console
                consoleOutput.innerHTML = "";
                if (result.logs.length === 0) {
                    consoleOutput.innerHTML = `<div class="console-line"><span class="console-timestamp">[System]</span><span class="console-log-result">Code executed successfully with no console.log output.</span></div>`;
                } else {
                    result.logs.forEach(log => {
                        const line = document.createElement("div");
                        line.className = "console-line";
                        
                        const time = document.createElement("span");
                        time.className = "console-timestamp";
                        time.textContent = `[${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}]`;
                        
                        const msg = document.createElement("span");
                        msg.className = `console-log-${log.type}`;
                        msg.textContent = log.text;
                        
                        line.appendChild(time);
                        line.appendChild(msg);
                        consoleOutput.appendChild(line);
                    });
                }
                
                // Scroll console to bottom
                consoleOutput.scrollTop = consoleOutput.scrollHeight;
            });
        }
    },

    // --- CHALLENGE ARENA WORKSPACE ---
    renderChallengeList: function() {
        const container = document.getElementById("challenge-list-container");
        if (!container) return;

        container.innerHTML = "";
        window.CHALLENGES.forEach(c => {
            const isBeaten = this.state.challengesBeaten.includes(c.id);
            const isActive = this.state.activeChallengeId === c.id;

            const card = document.createElement("button");
            card.className = `challenge-item ${isActive ? 'active' : ''}`;
            card.innerHTML = `
                <div class="challenge-item-header">
                    <span class="challenge-name">${c.name} ${isBeaten ? '✓' : ''}</span>
                    <span class="challenge-xp-badge">+${c.xpReward} XP</span>
                </div>
                <div class="challenge-difficulty ${c.difficultyClass}">${c.difficulty}</div>
            `;
            card.addEventListener("click", () => {
                this.state.activeChallengeId = c.id;
                this.renderChallengeList();
                this.renderChallengeWorkspace();
            });
            container.appendChild(card);
        });
    },

    getActiveChallenge: function() {
        return window.CHALLENGES.find(c => c.id === this.state.activeChallengeId) || window.CHALLENGES[0];
    },

    renderChallengeWorkspace: function() {
        const challenge = this.getActiveChallenge();
        if (!challenge) return;

        // DOM elements
        const nameEl = document.getElementById("challenge-active-name");
        const descEl = document.getElementById("challenge-active-desc");
        const diffEl = document.getElementById("challenge-active-difficulty");
        const xpEl = document.getElementById("challenge-active-xp");
        const textarea = document.getElementById("challenge-editor");
        const listContainer = document.getElementById("challenge-test-cases-list");
        const verifyBtn = document.getElementById("challenge-btn-submit");
        const statusText = document.getElementById("challenge-feedback-status");
        const resetBtn = document.getElementById("challenge-btn-reset");

        if (nameEl) nameEl.textContent = challenge.name;
        if (descEl) descEl.innerHTML = challenge.description;
        if (diffEl) {
            diffEl.textContent = `Difficulty: ${challenge.difficulty}`;
            diffEl.className = `lesson-breadcrumb ${challenge.difficultyClass}`;
        }
        if (xpEl) xpEl.textContent = `+${challenge.xpReward} XP`;

        // Set starter code
        if (textarea) {
            textarea.value = challenge.starterCode;
        }

        // Render test case lists (pending initial validation run)
        if (listContainer) {
            listContainer.innerHTML = "";
            challenge.tests.forEach((test, idx) => {
                const row = document.createElement("div");
                row.className = "test-case-row";
                row.innerHTML = `
                    <div class="test-case-status pending" id="test-case-status-${idx}">?</div>
                    <div>
                        <span style="color:var(--text-muted);">Assert:</span> 
                        <span style="color:var(--secondary);">${test.expr}</span> 
                        <span style="color:var(--text-muted);">returns</span> 
                        <span style="color:var(--primary);">${JSON.stringify(test.expected)}</span>
                    </div>
                `;
                listContainer.appendChild(row);
            });
        }

        if (statusText) {
            statusText.textContent = "Write solution and verify";
            statusText.style.color = "var(--text-muted)";
        }

        // Bind verification buttons
        if (verifyBtn && textarea && statusText) {
            // Remove previous listeners using cloning
            const newVerifyBtn = verifyBtn.cloneNode(true);
            verifyBtn.parentNode.replaceChild(newVerifyBtn, verifyBtn);
            
            newVerifyBtn.addEventListener("click", () => {
                const code = textarea.value;
                const verifyResult = window.Sandbox.verifyChallenge(code, challenge);
                
                // Update test case checklist DOM indicators
                verifyResult.testResults.forEach((res, idx) => {
                    const statusEl = document.getElementById(`test-case-status-${idx}`);
                    if (statusEl) {
                        if (res.passed) {
                            statusEl.className = "test-case-status passed";
                            statusEl.textContent = "✓";
                        } else {
                            statusEl.className = "test-case-status failed";
                            statusEl.textContent = "✗";
                        }
                    }
                });

                if (verifyResult.allPassed) {
                    statusText.textContent = "Verification Success! Code passed all tests.";
                    statusText.style.color = "var(--success)";
                    
                    const isNewUnlock = !this.state.challengesBeaten.includes(challenge.id);
                    if (isNewUnlock) {
                        this.state.challengesBeaten.push(challenge.id);
                        this.addXp(challenge.xpReward);
                        this.unlockBadge("badge_arena_victor");
                        this.saveState();
                        this.renderChallengeList();
                    }
                } else {
                    statusText.textContent = "Verification Failed. Check test outputs.";
                    statusText.style.color = "var(--danger)";
                }
            });
        }

        // Reset starter code
        if (resetBtn && textarea) {
            const newReset = resetBtn.cloneNode(true);
            resetBtn.parentNode.replaceChild(newReset, resetBtn);
            newReset.addEventListener("click", () => {
                textarea.value = challenge.starterCode;
                // reset status rows
                challenge.tests.forEach((_, idx) => {
                    const statusEl = document.getElementById(`test-case-status-${idx}`);
                    if (statusEl) {
                        statusEl.className = "test-case-status pending";
                        statusEl.textContent = "?";
                    }
                });
                statusText.textContent = "Write solution and verify";
                statusText.style.color = "var(--text-muted)";
            });
        }
    }
};

// Start application when DOMContentLoaded
window.addEventListener("DOMContentLoaded", () => {
    window.App = App;
    App.init();
});