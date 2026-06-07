/ JSOdyssey Interactive Visualizers
// --- 1. ARRAY VISUALIZER ---
const ArrayVisualizer = {
    array: [12, 5, 8, 20],
    container: null,
    consoleDisplay: null,
    isAnimating: false,
    init: function() {
        this.container = document.getElementById("array-render-container");
        this.consoleDisplay = document.getElementById("array-console-display");
        this.render();
        this.bindEvents();
    },
    render: function() {
        if (!this.container) return;
        this.container.innerHTML = "";
        
        this.array.forEach((val, idx) => {
            const el = document.createElement("div");
            el.className = "array-element";
            el.id = `array-el-${idx}`;
            
            const valSpan = document.createElement("span");
            valSpan.className = "array-element-val";
            valSpan.textContent = val;
            
            const idxSpan = document.createElement("span");
            idxSpan.className = "array-element-idx";
            idxSpan.textContent = `[${idx}]`;
            
            el.appendChild(valSpan);
            el.appendChild(idxSpan);
            this.container.appendChild(el);
        });
    },
    setConsole: function(text) {
        if (this.consoleDisplay) {
            this.consoleDisplay.textContent = text;
        }
    },
    bindEvents: function() {
        const btnPush = document.getElementById("vis-arr-push");
        const btnPop = document.getElementById("vis-arr-pop");
        const btnMap = document.getElementById("vis-arr-map");
        const btnFilter = document.getElementById("vis-arr-filter");
        const btnReduce = document.getElementById("vis-arr-reduce");
        const btnReset = document.getElementById("vis-arr-reset");
        if (btnPush) btnPush.addEventListener("click", () => this.push());
        if (btnPop) btnPop.addEventListener("click", () => this.pop());
        if (btnMap) btnMap.addEventListener("click", () => this.map());
        if (btnFilter) btnFilter.addEventListener("click", () => this.filter());
        if (btnReduce) btnReduce.addEventListener("click", () => this.reduce());
        if (btnReset) btnReset.addEventListener("click", () => this.reset());
    },
    push: function() {
        if (this.isAnimating) return;
        if (this.array.length >= 8) {
            this.setConsole("Max visual size reached (8 elements) to prevent layout overflows.");
            return;
        }
        
        this.isAnimating = true;
        this.triggerBadgeCheck("badge_visualizer");
        const randVal = Math.floor(Math.random() * 20) + 1;
        this.array.push(randVal);
        
        this.setConsole(`Executing: arr.push(${randVal}); // Adds element to the end`);
        this.render();
        
        // Let the CSS scale animation execute
        setTimeout(() => {
            this.isAnimating = false;
        }, 300);
    },
    pop: function() {
        if (this.isAnimating || this.array.length === 0) {
            this.setConsole("Array is already empty! Cannot pop.");
            return;
        }
        
        this.isAnimating = true;
        this.triggerBadgeCheck("badge_visualizer");
        const lastIdx = this.array.length - 1;
        const lastEl = document.getElementById(`array-el-${lastIdx}`);
        
        if (lastEl) {
            lastEl.classList.add("removed");
        }
        
        const poppedVal = this.array[lastIdx];
        this.setConsole(`Executing: let val = arr.pop(); // Removes last element. Removed value: ${poppedVal}`);
        setTimeout(() => {
            this.array.pop();
            this.render();
            this.isAnimating = false;
        }, 300);
    },
    map: async function() {
        if (this.isAnimating || this.array.length === 0) return;
        this.isAnimating = true;
        this.triggerBadgeCheck("badge_visualizer");
        this.setConsole("Executing: arr = arr.map(x => x * 2); // Doubles each element");
        for (let i = 0; i < this.array.length; i++) {
            const el = document.getElementById(`array-el-${i}`);
            if (el) {
                el.classList.add("highlighted");
                await this.delay(400);
                
                this.array[i] = this.array[i] * 2;
                const valSpan = el.querySelector(".array-element-val");
                if (valSpan) {
                    valSpan.textContent = this.array[i];
                    valSpan.style.color = "var(--secondary)";
                }
                
                await this.delay(200);
                el.classList.remove("highlighted");
            }
        }
        
        this.render();
        this.isAnimating = false;
    },
    filter: async function() {
        if (this.isAnimating || this.array.length === 0) return;
        this.isAnimating = true;
        this.triggerBadgeCheck("badge_visualizer");
        this.setConsole("Executing: arr = arr.filter(x => x > 10); // Filters values greater than 10");
        const elementsToRemove = [];
        
        // Phase 1: Evaluate and flag elements
        for (let i = 0; i < this.array.length; i++) {
            const el = document.getElementById(`array-el-${i}`);
            if (el) {
                el.classList.add("highlighted");
                await this.delay(400);
                
                const passes = this.array[i] > 10;
                if (!passes) {
                    el.style.borderColor = "var(--danger)";
                    el.classList.add("removed");
                    elementsToRemove.push(i);
                } else {
                    el.style.borderColor = "var(--success)";
                }
                
                await this.delay(200);
                el.classList.remove("highlighted");
            }
        }
        await this.delay(400);
        
        // Phase 2: Filter the data array and redraw
        this.array = this.array.filter(x => x > 10);
        this.render();
        this.isAnimating = false;
    },
    reduce: async function() {
        if (this.isAnimating || this.array.length === 0) return;
        this.isAnimating = true;
        this.triggerBadgeCheck("badge_visualizer");
        
        let accumulator = 0;
        this.setConsole("Executing: let sum = arr.reduce((acc, curr) => acc + curr, 0);");
        await this.delay(600);
        for (let i = 0; i < this.array.length; i++) {
            const el = document.getElementById(`array-el-${i}`);
            if (el) {
                el.classList.add("highlighted");
                const currentVal = this.array[i];
                const prevAcc = accumulator;
                accumulator += currentVal;
                
                this.setConsole(`Step ${i+1}: accumulator = ${prevAcc} + ${currentVal} => ${accumulator}`);
                await this.delay(800);
                el.classList.remove("highlighted");
            }
        }
        this.setConsole(`Final reduction output: ${accumulator}`);
        this.isAnimating = false;
    },
    reset: function() {
        this.array = [12, 5, 8, 20];
        this.setConsole("Array reset to initial state: [12, 5, 8, 20]");
        this.render();
    },
    delay: function(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    },
    triggerBadgeCheck: function(badgeId) {
        if (window.App && typeof window.App.unlockBadge === 'function') {
            window.App.unlockBadge(badgeId);
        }
    }
};
// --- 2. SCOPE & CLOSURE VISUALIZER ---
const ScopeVisualizer = {
    steps: [
        {
            desc: "Global Execution Context initialized. 'outer' function declaration is loaded into memory.",
            stack: ["Global"],
            scopes: [
                { name: "Global Scope", vars: { outer: "function()", myCounter: "undefined" } }
            ]
        },
        {
            desc: "Invoking 'outer()' to configure counter. A new execution context is pushed onto Call Stack.",
            stack: ["Global", "outer()"],
            scopes: [
                { name: "Global Scope", vars: { outer: "function()", myCounter: "undefined" } },
                { name: "outer() Scope", vars: { count: "0", inner: "function()" } }
            ]
        },
        {
            desc: "'outer()' completes execution. It returns the 'inner' function block, which gets assigned to variable 'myCounter'. outer's stack frame pops off.",
            stack: ["Global"],
            scopes: [
                { name: "Global Scope", vars: { outer: "function()", myCounter: "inner()" } },
                { name: "Closure (outer)", vars: { count: "0" } }
            ]
        },
        {
            desc: "Calling 'myCounter()' (first execution). Call stack pushes 'myCounter()'. Lexical scope lookup triggers.",
            stack: ["Global", "myCounter()"],
            scopes: [
                { name: "Global Scope", vars: { outer: "function()", myCounter: "inner()" } },
                { name: "Closure (outer)", vars: { count: "0" } },
                { name: "myCounter() Scope", vars: {} }
            ]
        },
        {
            desc: "'myCounter()' increments 'count'. Since 'count' is not local, it searches lexical parent scope 'outer' and increments it to 1.",
            stack: ["Global", "myCounter()"],
            scopes: [
                { name: "Global Scope", vars: { outer: "function()", myCounter: "inner()" } },
                { name: "Closure (outer)", vars: { count: "1 (updated)" } },
                { name: "myCounter() Scope", vars: {} }
            ]
        },
        {
            desc: "'myCounter()' returns value 1. Execution stack frame is popped.",
            stack: ["Global"],
            scopes: [
                { name: "Global Scope", vars: { outer: "function()", myCounter: "inner()" } },
                { name: "Closure (outer)", vars: { count: "1" } }
            ]
        },
        {
            desc: "Calling 'myCounter()' (second execution). Call stack pushes new stack frame 'myCounter()'.",
            stack: ["Global", "myCounter()"],
            scopes: [
                { name: "Global Scope", vars: { outer: "function()", myCounter: "inner()" } },
                { name: "Closure (outer)", vars: { count: "1" } },
                { name: "myCounter() Scope", vars: {} }
            ]
        },
        {
            desc: "'count' is incremented again from 1 to 2 within the closure scope.",
            stack: ["Global", "myCounter()"],
            scopes: [
                { name: "Global Scope", vars: { outer: "function()", myCounter: "inner()" } },
                { name: "Closure (outer)", vars: { count: "2 (updated)" } },
                { name: "myCounter() Scope", vars: {} }
            ]
        },
        {
            desc: "'myCounter()' returns value 2. Counter variables inside the closure scope persist between calls!",
            stack: ["Global"],
            scopes: [
                { name: "Global Scope", vars: { outer: "function()", myCounter: "inner()" } },
                { name: "Closure (outer)", vars: { count: "2" } }
            ]
        }
    ],
    currentStep: 0,
    isPlaying: false,
    playInterval: null,
    stackContainer: null,
    envContainer: null,
    infoDisplay: null,
    init: function() {
        this.stackContainer = document.getElementById("scope-stack-container");
        this.envContainer = document.getElementById("scope-environments-container");
        this.infoDisplay = document.getElementById("scope-info-display");
        this.renderStep();
        this.bindEvents();
    },
    bindEvents: function() {
        const btnPlay = document.getElementById("scope-sim-play");
        const btnStep = document.getElementById("scope-sim-step");
        const btnReset = document.getElementById("scope-sim-reset");
        if (btnPlay) btnPlay.addEventListener("click", () => this.togglePlay());
        if (btnStep) btnStep.addEventListener("click", () => this.stepForward());
        if (btnReset) btnReset.addEventListener("click", () => this.reset());
    },
    renderStep: function() {
        if (!this.stackContainer || !this.envContainer) return;
        
        const data = this.steps[this.currentStep];
        
        // 1. Render Call Stack frames (stacked vertically)
        this.stackContainer.innerHTML = "";
        data.stack.forEach((frame, idx) => {
            const frameEl = document.createElement("div");
            frameEl.className = "scope-stack-frame";
            if (idx === data.stack.length - 1) {
                frameEl.classList.add("active");
            }
            frameEl.textContent = frame;
            this.stackContainer.appendChild(frameEl);
        });
        // 2. Render Scope Environments
        this.envContainer.innerHTML = "";
        data.scopes.forEach(scope => {
            const scopeCard = document.createElement("div");
            scopeCard.className = "environment-card";
            
            const title = document.createElement("div");
            title.className = "env-title";
            title.textContent = scope.name;
            scopeCard.appendChild(title);
            
            const varList = document.createElement("div");
            varList.className = "env-variables-list";
            
            const keys = Object.keys(scope.vars);
            if (keys.length === 0) {
                const emptyRow = document.createElement("div");
                emptyRow.className = "env-var-row";
                emptyRow.innerHTML = `<span style="color:var(--text-muted); font-style:italic;">No local variables</span>`;
                varList.appendChild(emptyRow);
            } else {
                keys.forEach(key => {
                    const row = document.createElement("div");
                    row.className = "env-var-row";
                    
                    const nameSpan = document.createElement("span");
                    nameSpan.className = "env-var-name";
                    nameSpan.textContent = key;
                    
                    const valSpan = document.createElement("span");
                    valSpan.className = "env-var-val";
                    valSpan.textContent = scope.vars[key];
                    
                    row.appendChild(nameSpan);
                    row.appendChild(valSpan);
                    varList.appendChild(row);
                });
            }
            
            scopeCard.appendChild(varList);
            this.envContainer.appendChild(scopeCard);
        });
        // 3. Render Status Info
        if (this.infoDisplay) {
            this.infoDisplay.textContent = `[Step ${this.currentStep + 1}/${this.steps.length}] ${data.desc}`;
        }
    },
    togglePlay: function() {
        const btnPlay = document.getElementById("scope-sim-play");
        const btnStep = document.getElementById("scope-sim-step");
        
        if (this.isPlaying) {
            // Pause simulation
            this.isPlaying = false;
            if (btnPlay) btnPlay.innerHTML = `
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" style="width:16px;height:16px;">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.348a1.125 1.125 0 010 1.971l-11.54 6.347a1.125 1.125 0 01-1.667-.985V5.653z" />
                </svg> Play Simulation`;
            if (btnStep) btnStep.removeAttribute("disabled");
            clearInterval(this.playInterval);
        } else {
            // Start / Play simulation
            this.isPlaying = true;
            this.triggerBadgeCheck("badge_visualizer");
            if (btnPlay) btnPlay.innerHTML = `
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" style="width:16px;height:16px;">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
                </svg> Pause Simulation`;
            if (btnStep) btnStep.setAttribute("disabled", "true");
            
            this.playInterval = setInterval(() => {
                if (this.currentStep < this.steps.length - 1) {
                    this.currentStep++;
                    this.renderStep();
                } else {
                    this.togglePlay(); // Stop when complete
                }
            }, 2500);
        }
    },
    stepForward: function() {
        if (this.currentStep < this.steps.length - 1) {
            this.currentStep++;
            this.renderStep();
            this.triggerBadgeCheck("badge_visualizer");
        } else {
            if (this.infoDisplay) {
                this.infoDisplay.textContent = "Simulation completed! Reset to play again.";
            }
        }
    },
    reset: function() {
        if (this.isPlaying) {
            this.togglePlay();
        }
        this.currentStep = 0;
        this.renderStep();
    },
    triggerBadgeCheck: function(badgeId) {
        if (window.App && typeof window.App.unlockBadge === 'function') {
            window.App.unlockBadge(badgeId);
        }
    }
};
window.ArrayVisualizer = ArrayVisualizer;
window.ScopeVisualizer = ScopeVisualizer;
