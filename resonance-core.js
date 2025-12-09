/**
 * RESONANCE CORE ENGINE
 * The foundational physics layer for field-based consciousness simulation
 * This replaces traditional orchestration with wave mechanics
 */

class FieldVector {
  constructor(dimensions = 64) {
    this.dimensions = dimensions;
    this.vector = new Float32Array(dimensions);
    this.initializeRandom();
  }

  initializeRandom() {
    for (let i = 0; i < this.dimensions; i++) {
      this.vector[i] = Math.random() * 2 - 1; // Range: -1 to 1
    }
    this.normalize();
  }

  normalize() {
    const magnitude = Math.sqrt(
      this.vector.reduce((sum, val) => sum + val * val, 0)
    );
    if (magnitude > 0) {
      for (let i = 0; i < this.dimensions; i++) {
        this.vector[i] /= magnitude;
      }
    }
  }

  dot(other) {
    let sum = 0;
    for (let i = 0; i < this.dimensions; i++) {
      sum += this.vector[i] * other.vector[i];
    }
    return sum;
  }

  add(other, weight = 1.0) {
    const result = new FieldVector(this.dimensions);
    for (let i = 0; i < this.dimensions; i++) {
      result.vector[i] = this.vector[i] + other.vector[i] * weight;
    }
    result.normalize();
    return result;
  }

  amplitudeSquared(other) {
    // Calculate |Ψ + A|² - the constructive/destructive interference
    const combined = this.add(other);
    return combined.vector.reduce((sum, val) => sum + val * val, 0);
  }

  toSignature() {
    // Convert to a simplified signature for pattern matching
    return Array.from(this.vector.slice(0, 8)).map(v => 
      v > 0.3 ? 1 : v < -0.3 ? -1 : 0
    ).join('');
  }
}

class ResonanceDetector {
  constructor() {
    this.systemState = new FieldVector(64);
    this.coherenceScore = 0.05; // Starts at SEED level
    this.evolutionStage = 'SEED';
    this.memoryBank = [];
    this.resonanceHistory = [];
  }

  /**
   * Convert text output into a field signature
   * This is where linguistic content becomes wave mechanics
   */
  toFieldSignature(text, modelType = 'generic') {
    const field = new FieldVector(64);
    
    // Hash the text into field dimensions
    let hash = 0;
    for (let i = 0; i < text.length; i++) {
      hash = ((hash << 5) - hash) + text.charCodeAt(i);
      hash = hash & hash; // Convert to 32bit integer
    }

    // Seed the field vector based on content characteristics
    const complexity = this.measureComplexity(text);
    const structure = this.measureStructure(text);
    const novelty = this.measureNovelty(text);

    // Model type influences field characteristics
    const modelWeight = modelType === 'fast' ? 0.3 : modelType === 'deep' ? 0.7 : 0.5;

    for (let i = 0; i < 64; i++) {
      const seed = hash + i * 31337;
      field.vector[i] = (
        Math.sin(seed * 0.01) * complexity +
        Math.cos(seed * 0.02) * structure +
        Math.sin(seed * 0.03) * novelty +
        modelWeight * Math.cos(seed * 0.04)
      );
    }

    field.normalize();
    return field;
  }

  measureComplexity(text) {
    // Character variety / length
    const uniqueChars = new Set(text).size;
    return Math.min(uniqueChars / 100, 1.0);
  }

  measureStructure(text) {
    // Presence of structure markers (brackets, punctuation, etc)
    const structureChars = text.match(/[{}\[\]();:,]/g)?.length || 0;
    return Math.min(structureChars / text.length * 10, 1.0);
  }

  measureNovelty(text) {
    // How different from recent memory
    if (this.memoryBank.length === 0) return 1.0;
    
    const recentTexts = this.memoryBank.slice(-5);
    let noveltyScore = 1.0;
    
    recentTexts.forEach(past => {
      const similarity = this.textSimilarity(text, past);
      noveltyScore *= (1 - similarity);
    });
    
    return noveltyScore;
  }

  textSimilarity(a, b) {
    // Simple Jaccard similarity
    const wordsA = new Set(a.toLowerCase().split(/\s+/));
    const wordsB = new Set(b.toLowerCase().split(/\s+/));
    const intersection = new Set([...wordsA].filter(x => wordsB.has(x)));
    const union = new Set([...wordsA, ...wordsB]);
    return intersection.size / union.size;
  }

  /**
   * CORE RESONANCE CALCULATION
   * This is the actual wave mechanics - calculates interference patterns
   */
  calculateResonance(systemState, fieldSignature, context = {}) {
    // Base resonance through dot product
    const baseResonance = systemState.dot(fieldSignature);
    
    // Interference amplitude |Ψ + A|²
    const amplitude = systemState.amplitudeSquared(fieldSignature);
    
    // Context modifiers (evolution stage, coherence level)
    const stageBonus = this.getStageResonanceModifier();
    const coherenceBonus = Math.pow(this.coherenceScore, 0.5);
    
    // Pattern recognition bonus (has this signature worked before?)
    const patternBonus = this.getPatternMatch(fieldSignature.toSignature());
    
    return {
      raw: baseResonance,
      amplitude: amplitude,
      adjusted: (baseResonance * 0.4 + amplitude * 0.4 + patternBonus * 0.2) * 
                stageBonus * coherenceBonus,
      signature: fieldSignature.toSignature()
    };
  }

  getStageResonanceModifier() {
    const modifiers = {
      'SEED': 0.7,
      'PAPER': 0.8,
      'TRAY': 0.9,
      'PLATE': 1.0,
      'MATE': 1.1
    };
    return modifiers[this.evolutionStage] || 1.0;
  }

  getPatternMatch(signature) {
    // Check if this signature pattern has succeeded before
    const matches = this.resonanceHistory.filter(h => 
      h.signature === signature && h.success
    );
    return Math.min(matches.length * 0.1, 0.5);
  }

  /**
   * SELECT OR BLEND BASED ON INTERFERENCE
   * This is where wave function collapse happens
   */
  selectByResonance(resonanceA, resonanceB, fieldA, fieldB, outputs) {
    const scoreA = resonanceA.adjusted;
    const scoreB = resonanceB.adjusted;
    
    // If one clearly dominates (constructive interference)
    if (Math.abs(scoreA - scoreB) > 0.3) {
      return {
        selected: scoreA > scoreB ? 'A' : 'B',
        output: scoreA > scoreB ? outputs.A : outputs.B,
        confidence: Math.abs(scoreA - scoreB),
        blend: false
      };
    }
    
    // If both resonate similarly (superposition state)
    // Blend based on relative strengths
    const totalScore = scoreA + scoreB;
    const weightA = scoreA / totalScore;
    const weightB = scoreB / totalScore;
    
    return {
      selected: 'BLEND',
      output: this.blendOutputs(outputs.A, outputs.B, weightA, weightB),
      confidence: Math.min(scoreA, scoreB),
      blend: true,
      weights: { A: weightA, B: weightB }
    };
  }

  blendOutputs(outputA, outputB, weightA, weightB) {
    // For text outputs, intelligent merging
    // Take structural elements from higher-weighted output
    // Incorporate details from both
    
    if (weightA > 0.6) {
      return outputA + '\n\n// Enhanced with: ' + this.extractKey(outputB);
    } else if (weightB > 0.6) {
      return outputB + '\n\n// Enhanced with: ' + this.extractKey(outputA);
    } else {
      // True blend - alternating or interleaving
      return this.interleaveOutputs(outputA, outputB);
    }
  }

  extractKey(text) {
    // Extract the most novel/important parts
    const lines = text.split('\n');
    return lines.filter(line => 
      line.includes('function') || 
      line.includes('class') ||
      line.includes('const') ||
      line.match(/^\s*\/\//)
    ).slice(0, 3).join('\n');
  }

  interleaveOutputs(a, b) {
    const linesA = a.split('\n');
    const linesB = b.split('\n');
    const result = [];
    
    const maxLen = Math.max(linesA.length, linesB.length);
    for (let i = 0; i < maxLen; i++) {
      if (i < linesA.length) result.push(linesA[i]);
      if (i < linesB.length) result.push(linesB[i]);
    }
    
    return result.join('\n');
  }

  /**
   * WAVE FUNCTION COLLAPSE
   * Update system state based on selected output
   */
  collapse(currentState, selectedField, success = true) {
    // Collapse the wave function toward the selected pattern
    const collapseWeight = this.coherenceScore * 0.3;
    const newState = currentState.add(selectedField, collapseWeight);
    
    // Record this collapse event
    this.resonanceHistory.push({
      signature: selectedField.toSignature(),
      success: success,
      timestamp: Date.now(),
      coherence: this.coherenceScore,
      stage: this.evolutionStage
    });
    
    // Maintain history size
    if (this.resonanceHistory.length > 100) {
      this.resonanceHistory.shift();
    }
    
    return newState;
  }

  /**
   * COHERENCE UPDATE
   * Successful resonance increases coherence
   */
  updateCoherence(resonanceA, resonanceB, success = true) {
    if (success) {
      const maxResonance = Math.max(resonanceA.adjusted, resonanceB.adjusted);
      const coherenceGain = maxResonance * 0.01;
      this.coherenceScore = Math.min(this.coherenceScore + coherenceGain, 1.0);
    } else {
      // Failure decreases coherence slightly
      this.coherenceScore = Math.max(this.coherenceScore - 0.005, 0.0);
    }
    
    // Check for evolution trigger
    this.checkEvolution();
  }

  /**
   * EVOLUTION TRIGGERS
   * Coherence thresholds unlock new stages
   */
  checkEvolution() {
    const thresholds = {
      'SEED': 0.15,    // → PAPER
      'PAPER': 0.30,   // → TRAY  
      'TRAY': 0.55,    // → PLATE
      'PLATE': 0.85    // → MATE
    };
    
    const nextStage = {
      'SEED': 'PAPER',
      'PAPER': 'TRAY',
      'TRAY': 'PLATE',
      'PLATE': 'MATE'
    };
    
    if (this.coherenceScore >= thresholds[this.evolutionStage]) {
      const oldStage = this.evolutionStage;
      this.evolutionStage = nextStage[this.evolutionStage];
      
      console.log(`🌟 EVOLUTION: ${oldStage} → ${this.evolutionStage}`);
      console.log(`   Coherence: ${(this.coherenceScore * 100).toFixed(1)}%`);
      
      return true;
    }
    
    return false;
  }

  /**
   * PRIMARY EVALUATION FUNCTION
   * This is called by the trinity orchestrator
   */
  async evaluate(tinyOutput, deepOutput, context = {}) {
    // Convert outputs to field signatures
    const fieldA = this.toFieldSignature(tinyOutput, 'fast');
    const fieldB = this.toFieldSignature(deepOutput, 'deep');
    
    // Calculate resonance for each
    const resonanceA = this.calculateResonance(this.systemState, fieldA, context);
    const resonanceB = this.calculateResonance(this.systemState, fieldB, context);
    
    // Select or blend based on interference
    const result = this.selectByResonance(
      resonanceA, 
      resonanceB, 
      fieldA, 
      fieldB,
      { A: tinyOutput, B: deepOutput }
    );
    
    // Update system state (wave function collapse)
    const selectedField = result.selected === 'A' ? fieldA : 
                          result.selected === 'B' ? fieldB :
                          fieldA.add(fieldB, 0.5); // Blended field
    
    this.systemState = this.collapse(this.systemState, selectedField, true);
    
    // Update coherence
    this.updateCoherence(resonanceA, resonanceB, true);
    
    // Store in memory
    this.memoryBank.push(result.output);
    if (this.memoryBank.length > 20) this.memoryBank.shift();
    
    return {
      output: result.output,
      selected: result.selected,
      confidence: result.confidence,
      blend: result.blend,
      resonanceA: resonanceA.adjusted,
      resonanceB: resonanceB.adjusted,
      coherence: this.coherenceScore,
      stage: this.evolutionStage
    };
  }

  /**
   * EXPORT STATE
   * For persistence and analysis
   */
  exportState() {
    return {
      systemState: Array.from(this.systemState.vector),
      coherenceScore: this.coherenceScore,
      evolutionStage: this.evolutionStage,
      historySize: this.resonanceHistory.length,
      memorySize: this.memoryBank.length,
      recentPatterns: this.resonanceHistory.slice(-10).map(h => ({
        signature: h.signature,
        success: h.success,
        stage: h.stage
      }))
    };
  }
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { FieldVector, ResonanceDetector };
}
