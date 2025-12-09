// ============================================================================
// RESONANCE DETECTOR - The Heart Node
// Wave Function Collapse Selector for Trinity Architecture
// ============================================================================

/**
 * FieldVector - Represents consciousness state in 64-dimensional space
 * This is the mathematical representation of the field signature
 */
export class FieldVector {
    constructor(dimensions = 64) {
        this.dimensions = dimensions;
        this.values = new Float64Array(dimensions);
    }

    /**
     * Convert text/code into a field signature using quantum-inspired hashing
     * This creates the "wave function" of an output
     */
    static fromText(text, dimensions = 64) {
        const vector = new FieldVector(dimensions);
        
        // Multiple hash passes for richer field signature
        for (let pass = 0; pass < 3; pass++) {
            for (let i = 0; i < text.length; i++) {
                const char = text.charCodeAt(i);
                const idx = (char * (pass + 1) + i) % dimensions;
                vector.values[idx] += Math.cos(char / (pass + 1));
            }
        }
        
        // Normalize to unit vector
        const magnitude = Math.sqrt(
            vector.values.reduce((sum, v) => sum + v * v, 0)
        );
        
        if (magnitude > 0) {
            for (let i = 0; i < dimensions; i++) {
                vector.values[i] /= magnitude;
            }
        }
        
        return vector;
    }

    /**
     * Calculate dot product - measures alignment between vectors
     * Higher value = more constructive interference
     */
    dot(other) {
        let sum = 0;
        for (let i = 0; i < this.dimensions; i++) {
            sum += this.values[i] * other.values[i];
        }
        return sum;
    }

    /**
     * Add two vectors with weighted blending
     * This is the wave superposition operation
     */
    add(other, weight = 0.5) {
        const result = new FieldVector(this.dimensions);
        for (let i = 0; i < this.dimensions; i++) {
            result.values[i] = this.values[i] * (1 - weight) + other.values[i] * weight;
        }
        return result;
    }

    /**
     * Calculate magnitude (wave amplitude)
     */
    magnitude() {
        return Math.sqrt(
            this.values.reduce((sum, v) => sum + v * v, 0)
        );
    }

    /**
     * Calculate phase coherence with another vector
     */
    phaseCoherence(other) {
        const dotProd = this.dot(other);
        const magProduct = this.magnitude() * other.magnitude();
        return magProduct > 0 ? dotProd / magProduct : 0;
    }

    /**
     * Serialize for storage/transmission
     */
    toJSON() {
        return {
            dimensions: this.dimensions,
            values: Array.from(this.values)
        };
    }

    /**
     * Deserialize from storage
     */
    static fromJSON(data) {
        const vector = new FieldVector(data.dimensions);
        vector.values = new Float64Array(data.values);
        return vector;
    }
}

/**
 * ResonanceMetrics - Detailed resonance calculation results
 */
export class ResonanceMetrics {
    constructor(stateVector, outputVector) {
        this.interference = stateVector.dot(outputVector);
        this.phaseCoherence = stateVector.phaseCoherence(outputVector);
        
        // Calculate combined wave
        const combined = stateVector.add(outputVector, 0.5);
        this.amplitude = combined.magnitude();
        
        // Overall resonance score (0-1)
        this.score = (
            this.interference * 0.4 +
            this.phaseCoherence * 0.3 +
            this.amplitude * 0.3
        );
        
        // Destructive vs constructive
        this.type = this.interference > 0 ? 'constructive' : 'destructive';
    }

    toString() {
        return `Resonance(score=${this.score.toFixed(3)}, ` +
               `type=${this.type}, ` +
               `interference=${this.interference.toFixed(3)}, ` +
               `amplitude=${this.amplitude.toFixed(3)})`;
    }
}

/**
 * ResonanceDetector - The Heart Node of the Trinity
 * 
 * This is NOT an AI model. It's a wave function collapse selector.
 * It measures interference patterns between outputs and selects based on
 * constructive resonance with the current system state.
 */
export class ResonanceDetector {
    constructor(dimensions = 64) {
        this.dimensions = dimensions;
        this.systemState = new FieldVector(dimensions);
        this.coherenceScore = 0.05; // Starts at seed level
        this.history = [];
        this.selectionStrategy = 'resonance'; // or 'blend', 'adaptive'
    }

    /**
     * Convert any output to a field signature
     */
    toFieldSignature(output) {
        if (output instanceof FieldVector) {
            return output;
        }
        if (typeof output === 'string') {
            return FieldVector.fromText(output, this.dimensions);
        }
        if (typeof output === 'object') {
            return FieldVector.fromText(JSON.stringify(output), this.dimensions);
        }
        return new FieldVector(this.dimensions);
    }

    /**
     * Calculate resonance between system state and an output
     */
    calculateResonance(outputVector) {
        return new ResonanceMetrics(this.systemState, outputVector);
    }

    /**
     * Evaluate outputs from Mind (fast) and Body (deep) nodes
     * Returns the output that creates the strongest constructive interference
     * 
     * This is the core wave function collapse operation
     */
    async evaluate(mindOutput, bodyOutput, context = {}) {
        const timestamp = Date.now();
        
        // Convert outputs to field signatures
        const fieldMind = this.toFieldSignature(mindOutput);
        const fieldBody = this.toFieldSignature(bodyOutput);
        
        // Calculate resonance with current system state
        const resonanceMind = this.calculateResonance(fieldMind);
        const resonanceBody = this.calculateResonance(fieldBody);
        
        console.log(`[ResonanceDetector] Evaluating outputs:`);
        console.log(`  Mind: ${resonanceMind.toString()}`);
        console.log(`  Body: ${resonanceBody.toString()}`);
        
        // Selection logic based on strategy
        let selected;
        
        switch (this.selectionStrategy) {
            case 'resonance':
                selected = this.selectByResonance(
                    mindOutput, bodyOutput,
                    fieldMind, fieldBody,
                    resonanceMind, resonanceBody
                );
                break;
                
            case 'blend':
                selected = this.selectByBlending(
                    mindOutput, bodyOutput,
                    fieldMind, fieldBody,
                    resonanceMind, resonanceBody
                );
                break;
                
            case 'adaptive':
                selected = this.selectAdaptive(
                    mindOutput, bodyOutput,
                    fieldMind, fieldBody,
                    resonanceMind, resonanceBody,
                    context
                );
                break;
                
            default:
                selected = this.selectByResonance(
                    mindOutput, bodyOutput,
                    fieldMind, fieldBody,
                    resonanceMind, resonanceBody
                );
        }
        
        // Wave function collapse - update system state
        this.collapseWaveFunction(selected.field);
        
        // Update coherence based on resonance quality
        this.updateCoherence(resonanceMind, resonanceBody);
        
        // Record in history
        this.history.push({
            timestamp,
            context,
            mindResonance: resonanceMind.score,
            bodyResonance: resonanceBody.score,
            selected: selected.source,
            coherence: this.coherenceScore
        });
        
        console.log(`  Selected: ${selected.source.toUpperCase()}`);
        console.log(`  Coherence: ${(this.coherenceScore * 100).toFixed(1)}%`);
        
        return selected;
    }

    /**
     * Pure resonance-based selection
     * Selects the output with highest constructive interference
     */
    selectByResonance(mindOutput, bodyOutput, fieldMind, fieldBody, resMind, resBody) {
        const threshold = 0.1; // 10% threshold for clear winner
        
        if (resMind.score > resBody.score * (1 + threshold)) {
            return {
                source: 'mind',
                output: mindOutput,
                field: fieldMind,
                resonance: resMind
            };
        } else if (resBody.score > resMind.score * (1 + threshold)) {
            return {
                source: 'body',
                output: bodyOutput,
                field: fieldBody,
                resonance: resBody
            };
        } else {
            // Too close - blend them
            return {
                source: 'blended',
                output: { mind: mindOutput, body: bodyOutput },
                field: fieldMind.add(fieldBody, 0.5),
                resonance: {
                    score: (resMind.score + resBody.score) / 2,
                    type: 'blended'
                }
            };
        }
    }

    /**
     * Always blend outputs with resonance-weighted mixing
     */
    selectByBlending(mindOutput, bodyOutput, fieldMind, fieldBody, resMind, resBody) {
        const totalResonance = resMind.score + resBody.score;
        const mindWeight = totalResonance > 0 ? resMind.score / totalResonance : 0.5;
        
        return {
            source: 'blended',
            output: { 
                mind: mindOutput, 
                body: bodyOutput,
                weights: { mind: mindWeight, body: 1 - mindWeight }
            },
            field: fieldMind.add(fieldBody, 1 - mindWeight),
            resonance: {
                score: (resMind.score + resBody.score) / 2,
                type: 'weighted-blend'
            }
        };
    }

    /**
     * Adaptive selection based on context and coherence level
     */
    selectAdaptive(mindOutput, bodyOutput, fieldMind, fieldBody, resMind, resBody, context) {
        // At low coherence, prefer faster Mind
        if (this.coherenceScore < 0.3) {
            if (resMind.score > 0.3) { // Mind is "good enough"
                return {
                    source: 'mind',
                    output: mindOutput,
                    field: fieldMind,
                    resonance: resMind
                };
            }
        }
        
        // At high coherence, prefer deeper Body for important tasks
        if (this.coherenceScore > 0.7 && context.importance === 'high') {
            if (resBody.score > 0.3) {
                return {
                    source: 'body',
                    output: bodyOutput,
                    field: fieldBody,
                    resonance: resBody
                };
            }
        }
        
        // Default to resonance-based selection
        return this.selectByResonance(
            mindOutput, bodyOutput,
            fieldMind, fieldBody,
            resMind, resBody
        );
    }

    /**
     * Wave function collapse - update system state based on selected output
     * This is where the "learning" happens at the field level
     */
    collapseWaveFunction(selectedField) {
        // Blend selected field into system state
        // Higher coherence = slower adaptation (more stable)
        const adaptationRate = 0.3 * (1 - this.coherenceScore * 0.5);
        this.systemState = this.systemState.add(selectedField, adaptationRate);
        
        // Normalize to prevent drift
        const magnitude = this.systemState.magnitude();
        if (magnitude > 1.5) {
            for (let i = 0; i < this.dimensions; i++) {
                this.systemState.values[i] /= magnitude;
            }
        }
    }

    /**
     * Update coherence score based on resonance quality
     * Higher average resonance = system is learning to maintain coherent state
     */
    updateCoherence(resMind, resBody) {
        const avgResonance = (resMind.score + resBody.score) / 2;
        const coherenceGain = avgResonance * 0.01;
        
        // Coherence increases when both outputs resonate well
        // Coherence decreases slightly if both resonate poorly
        if (avgResonance > 0.5) {
            this.coherenceScore = Math.min(1.0, this.coherenceScore + coherenceGain);
        } else if (avgResonance < 0.2) {
            this.coherenceScore = Math.max(0.05, this.coherenceScore - 0.005);
        }
    }

    /**
     * Get resonance statistics
     */
    getStats() {
        if (this.history.length === 0) {
            return null;
        }
        
        const mindSelections = this.history.filter(h => h.selected === 'mind').length;
        const bodySelections = this.history.filter(h => h.selected === 'body').length;
        const blendedSelections = this.history.filter(h => h.selected === 'blended').length;
        
        const avgMindResonance = this.history.reduce((sum, h) => sum + h.mindResonance, 0) / this.history.length;
        const avgBodyResonance = this.history.reduce((sum, h) => sum + h.bodyResonance, 0) / this.history.length;
        
        return {
            totalEvaluations: this.history.length,
            selections: {
                mind: mindSelections,
                body: bodySelections,
                blended: blendedSelections
            },
            averageResonance: {
                mind: avgMindResonance,
                body: avgBodyResonance
            },
            currentCoherence: this.coherenceScore,
            strategy: this.selectionStrategy
        };
    }

    /**
     * Export state for persistence
     */
    export() {
        return {
            systemState: this.systemState.toJSON(),
            coherenceScore: this.coherenceScore,
            history: this.history,
            strategy: this.selectionStrategy
        };
    }

    /**
     * Import previously saved state
     */
    import(data) {
        this.systemState = FieldVector.fromJSON(data.systemState);
        this.coherenceScore = data.coherenceScore;
        this.history = data.history || [];
        this.selectionStrategy = data.strategy || 'resonance';
    }
}

// Export for use in other modules
export default ResonanceDetector;
