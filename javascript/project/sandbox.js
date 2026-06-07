// Sandboxed JavaScript Execution Engine
window.Sandbox = {
    /**
     * Safely executes user code on the client-side, intercepting standard console channels.
     * @param {string} code - User-provided JavaScript code.
     * @returns {Object} Result of execution detailing logs, time, and errors.
     */
    run: function(code) {
        const logs = [];
        
        // Mock console handler to intercept output
        const customConsole = {
            log: function(...args) {
                const message = args.map(arg => {
                    if (arg === null) return 'null';
                    if (arg === undefined) return 'undefined';
                    if (typeof arg === 'object') {
                        try {
                            return JSON.stringify(arg, null, 2);
                        } catch (e) {
                            return String(arg);
                        }
                    }
                    return String(arg);
                }).join(' ');
                logs.push({ type: 'info', text: message });
            },
            warn: function(...args) {
                const message = args.join(' ');
                logs.push({ type: 'warn', text: `[Warning] ${message}` });
            },
            error: function(...args) {
                const message = args.join(' ');
                logs.push({ type: 'error', text: `[Error] ${message}` });
            }
        };
        let returnValue = undefined;
        let runtimeError = null;
        const startTime = performance.now();
        try {
            // Enclose user code in a function context and feed the custom console
            const runner = new Function('console', `
                "use strict";
                ${code}
            `);
            returnValue = runner(customConsole);
        } catch (e) {
            runtimeError = e.message;
            logs.push({ type: 'error', text: `Uncaught Exception: ${e.message}` });
        }
        
        const endTime = performance.now();
        const executionTimeMs = (endTime - startTime).toFixed(2);
        // Include return value in logs if execution succeeded
        if (!runtimeError && returnValue !== undefined) {
            logs.push({ type: 'result', text: `Output expression returned: ${JSON.stringify(returnValue)}` });
        }
        return {
            logs: logs,
            executionTime: executionTimeMs,
            returnValue: returnValue,
            error: runtimeError
        };
    },
    /**
     * Evaluates challenge solutions against a suite of assertions.
     * @param {string} userCode - User-written functions.
     * @param {Object} challenge - Challenge assertion data.
     * @returns {Object} Evaluation summary.
     */
    verifyChallenge: function(userCode, challenge) {
        const results = [];
        let allPassed = true;
        for (const test of challenge.tests) {
            // Append target evaluation expression to user code block
            const evaluationScript = `
                ${userCode}
                return ${test.expr};
            `;
            
            let testPassed = false;
            let actualOutput = undefined;
            let evaluationError = null;
            try {
                const evaluator = new Function(evaluationScript);
                actualOutput = evaluator();
                
                // Assert equality (support Array data comparisons)
                if (Array.isArray(test.expected)) {
                    testPassed = Array.isArray(actualOutput) && 
                                 actualOutput.length === test.expected.length && 
                                 actualOutput.every((val, idx) => val === test.expected[idx]);
                } else {
                    testPassed = actualOutput === test.expected;
                }
            } catch (e) {
                evaluationError = e.message;
                testPassed = false;
            }
            if (!testPassed) {
                allPassed = false;
            }
            results.push({
                test: test,
                passed: testPassed,
                actual: actualOutput,
                error: evaluationError
            });
        }
        return {
            allPassed: allPassed,
            testResults: results
        };
    }
};
