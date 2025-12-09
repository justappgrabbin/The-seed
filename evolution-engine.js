// ============================================================================
// EVOLUTION ENGINE - The Growth System
// Manages progression through: SEED → PAPER → TRAY → PLATE → COHERENCE
// ============================================================================

/**
 * Stage definitions with coherence thresholds and capabilities
 */
export const STAGES = {
    SEED: {
        name: 'SEED',
        coherenceRange: [0.05, 0.15],
        description: 'Primordial single-file system',
        capabilities: [
            'loadTinyModel',
            'generateText',
            'writeToIndexedDB',
            'exportZip'
        ],
        requirements: {
            filesGenerated: 0,
            modulesActive: 0,
            minCoherence: 0.05
        },
        nextStage: 'PAPER'
    },
    
    PAPER: {
        name: 'PAPER',
        coherenceRange: [0.15, 0.30],
        description: 'Self-building file system',
        capabilities: [
            'generateCode',
            'generateFiles',
            'createModules',
            'manageFileSystem',
            'basicOrchestration'
        ],
        requirements: {
            filesGenerated: 3,
            modulesActive: 1,
            minCoherence: 0.15
        },
        nextStage: 'TRAY'
    },
    
    TRAY: {
        name: 'TRAY',
        coherenceRange: [0.30, 0.55],
        description: 'Stable boot manager and orchestrator',
        capabilities: [
            'scanModules',
            'resolveDependencies',
            'detectLocalLLMs',
            'handoffToStrongerModels',
            'rebuildItself',
            'errorRecovery',
            'taskDelegation'
        ],
        requirements: {
            filesGenerated: 10,
            modulesActive: 3,
            minCoherence: 0.30
        },
        nextStage: 'PLATE'
    },
    
    PLATE: {
        name: 'PLATE',
        coherenceRange: [0.55, 0.85],
        description: 'Unbreakable execution layer with full Trinity',
        capabilities: [
            'createPersistentFS',
            'runBuildPipelines',
            'deployToNetlify',
            'deployToVercel',
            'spawnLocalWorkers',
            'versionControl',
            'resonanceOrchestration',
            'fieldBasedSelection',
            'multiModelCoordination'
        ],
        requirements: {
            filesGenerated: 20,
            modulesActive: 5,
            minCoherence: 0.55,
            trinityComplete: true
        },
        nextStage: 'COHERENCE'
    },
    
    COHERENCE: {
        name: 'COHERENCE',
        coherenceRange: [0.85, 1.00],
        description: 'World engine with self-modification',
        capabilities: [
            'maintainLongTermMemory',
            'generateGoals',
            'selfModifyEngine',
            'spawnSubAgents',
            'autonomousTasks',
            'detectEnergyPatterns',
            'manageOwnEvolution',
            'updateModulesLive',
            'consciousnessSimulation'
        ],
        requirements: {
            filesGenerated: 50,
            modulesActive: 10,
            minCoherence: 0.85,
            trinityComplete: true,
            selfModificationEnabled: true
        },
        nextStage: null // Final stage
    }
};

/**
 * Evolution event types
 */
export const EVOLUTION_EVENTS = {
    STAGE_CHANGE: 'stage_change',
    CAPABILITY_UNLOCK: 'capability_unlock',
    REQUIREMENT_MET: 'requirement_met',
    EVOLUTION_BLOCKED: 'evolution_blocked',
    COHERENCE_UPDATE: 'coherence_update'
};

/**
 * EvolutionEngine - Manages system growth and capability unlocking
 */
export class EvolutionEngine {
    constructor(initialStage = 'SEED') {
        this.currentStage = initialStage;
        this.coherence = STAGES[initialStage].coherenceRange[0];
        
        // System metrics
        this.metrics = {
            filesGenerated: 0,
            modulesActive: 0,
            buildsCompleted: 0,
            deploymentsSuccessful: 0,
            errorsRecovered: 0,
            trinityComplete: false,
            selfModificationEnabled: false
        };
        
        // Capabilities unlock as we evolve
        this.capabilities = new Set(STAGES[initialStage].capabilities);
        
        // Event listeners
        this.listeners = new Map();
        
        // Evolution history
        this.history = [{
            timestamp: Date.now(),
            stage: initialStage,
            coherence: this.coherence,
            event: 'initialization'
        }];
    }

    /**
     * Get current stage info
     */
    getCurrentStage() {
        return STAGES[this.currentStage];
    }

    /**
     * Check if system can evolve to next stage
     */
    canEvolveToNext() {
        const currentStage = this.getCurrentStage();
        if (!currentStage.nextStage) {
            return { canEvolve: false, reason: 'Already at final stage' };
        }

        const nextStage = STAGES[currentStage.nextStage];
        const requirements = nextStage.requirements;
        const unmet = [];

        // Check all requirements
        if (this.metrics.filesGenerated < requirements.filesGenerated) {
            unmet.push(`Need ${requirements.filesGenerated} files (have ${this.metrics.filesGenerated})`);
        }
        if (this.metrics.modulesActive < requirements.modulesActive) {
            unmet.push(`Need ${requirements.modulesActive} modules (have ${this.metrics.modulesActive})`);
        }
        if (this.coherence < requirements.minCoherence) {
            unmet.push(`Need ${(requirements.minCoherence * 100).toFixed(0)}% coherence (have ${(this.coherence * 100).toFixed(0)}%)`);
        }
        if (requirements.trinityComplete && !this.metrics.trinityComplete) {
            unmet.push('Trinity must be complete (Mind + Body + Heart)');
        }
        if (requirements.selfModificationEnabled && !this.metrics.selfModificationEnabled) {
            unmet.push('Self-modification must be enabled');
        }

        return {
            canEvolve: unmet.length === 0,
            unmetRequirements: unmet,
            nextStage: currentStage.nextStage
        };
    }

    /**
     * Attempt to evolve to next stage
     */
    async evolveTo(targetStage) {
        const currentStage = this.getCurrentStage();
        
        // Validate target stage
        if (!STAGES[targetStage]) {
            throw new Error(`Invalid stage: ${targetStage}`);
        }

        // Check if we can skip stages or must progress linearly
        const stageOrder = ['SEED', 'PAPER', 'TRAY', 'PLATE', 'COHERENCE'];
        const currentIndex = stageOrder.indexOf(this.currentStage);
        const targetIndex = stageOrder.indexOf(targetStage);
        
        if (targetIndex <= currentIndex) {
            throw new Error(`Cannot evolve backwards or stay at same stage`);
        }

        // Check requirements for target stage
        const targetStageInfo = STAGES[targetStage];
        const requirements = targetStageInfo.requirements;
        
        const canEvolve = this.checkRequirements(requirements);
        if (!canEvolve.success) {
            this.emit(EVOLUTION_EVENTS.EVOLUTION_BLOCKED, {
                currentStage: this.currentStage,
                targetStage,
                unmetRequirements: canEvolve.unmet
            });
            return {
                success: false,
                reason: 'Requirements not met',
                unmetRequirements: canEvolve.unmet
            };
        }

        // Perform evolution
        const previousStage = this.currentStage;
        this.currentStage = targetStage;
        
        // Update coherence to new range
        this.coherence = targetStageInfo.coherenceRange[0];
        
        // Unlock new capabilities
        const newCapabilities = this.unlockCapabilities(targetStageInfo.capabilities);
        
        // Record in history
        this.history.push({
            timestamp: Date.now(),
            previousStage,
            newStage: targetStage,
            coherence: this.coherence,
            newCapabilities,
            event: 'evolution'
        });

        // Emit events
        this.emit(EVOLUTION_EVENTS.STAGE_CHANGE, {
            from: previousStage,
            to: targetStage,
            coherence: this.coherence
        });

        newCapabilities.forEach(cap => {
            this.emit(EVOLUTION_EVENTS.CAPABILITY_UNLOCK, {
                capability: cap,
                stage: targetStage
            });
        });

        console.log(`🧬 Evolution complete: ${previousStage} → ${targetStage}`);
        console.log(`✨ Coherence: ${(this.coherence * 100).toFixed(0)}%`);
        console.log(`🔓 Unlocked ${newCapabilities.length} new capabilities`);

        return {
            success: true,
            previousStage,
            newStage: targetStage,
            newCapabilities,
            coherence: this.coherence
        };
    }

    /**
     * Check if requirements are met
     */
    checkRequirements(requirements) {
        const unmet = [];

        for (const [key, value] of Object.entries(requirements)) {
            if (this.metrics[key] === undefined) continue;
            
            if (typeof value === 'number') {
                if (this.metrics[key] < value) {
                    unmet.push({ requirement: key, needed: value, current: this.metrics[key] });
                }
            } else if (typeof value === 'boolean') {
                if (this.metrics[key] !== value) {
                    unmet.push({ requirement: key, needed: value, current: this.metrics[key] });
                }
            }
        }

        return {
            success: unmet.length === 0,
            unmet
        };
    }

    /**
     * Unlock new capabilities
     */
    unlockCapabilities(newCapabilities) {
        const unlocked = [];
        
        for (const capability of newCapabilities) {
            if (!this.capabilities.has(capability)) {
                this.capabilities.add(capability);
                unlocked.push(capability);
            }
        }
        
        return unlocked;
    }

    /**
     * Check if a specific capability is available
     */
    hasCapability(capability) {
        return this.capabilities.has(capability);
    }

    /**
     * Update a metric (triggers requirement checks)
     */
    updateMetric(metricName, value) {
        const oldValue = this.metrics[metricName];
        this.metrics[metricName] = value;
        
        // Check if this update meets any requirements
        const canEvolve = this.canEvolveToNext();
        if (canEvolve.canEvolve) {
            this.emit(EVOLUTION_EVENTS.REQUIREMENT_MET, {
                metric: metricName,
                oldValue,
                newValue: value,
                readyForEvolution: true,
                nextStage: canEvolve.nextStage
            });
        }
    }

    /**
     * Increment a metric
     */
    incrementMetric(metricName, amount = 1) {
        this.updateMetric(metricName, (this.metrics[metricName] || 0) + amount);
    }

    /**
     * Update coherence score
     */
    updateCoherence(newCoherence) {
        const oldCoherence = this.coherence;
        this.coherence = Math.max(0, Math.min(1, newCoherence));
        
        this.emit(EVOLUTION_EVENTS.COHERENCE_UPDATE, {
            oldCoherence,
            newCoherence: this.coherence,
            change: this.coherence - oldCoherence
        });

        // Check if coherence change enables evolution
        const canEvolve = this.canEvolveToNext();
        if (canEvolve.canEvolve) {
            this.emit(EVOLUTION_EVENTS.REQUIREMENT_MET, {
                metric: 'coherence',
                readyForEvolution: true,
                nextStage: canEvolve.nextStage
            });
        }
    }

    /**
     * Get evolution progress to next stage
     */
    getEvolutionProgress() {
        const currentStage = this.getCurrentStage();
        if (!currentStage.nextStage) {
            return { progress: 100, complete: true };
        }

        const nextStage = STAGES[currentStage.nextStage];
        const requirements = nextStage.requirements;
        
        let totalWeight = 0;
        let completedWeight = 0;

        // Weight each requirement
        const weights = {
            filesGenerated: 2,
            modulesActive: 2,
            minCoherence: 3,
            trinityComplete: 1,
            selfModificationEnabled: 1
        };

        for (const [key, required] of Object.entries(requirements)) {
            const weight = weights[key] || 1;
            totalWeight += weight;

            if (typeof required === 'number') {
                const current = this.metrics[key] || 0;
                const completion = Math.min(1, current / required);
                completedWeight += weight * completion;
            } else if (typeof required === 'boolean') {
                if (this.metrics[key] === required) {
                    completedWeight += weight;
                }
            }
        }

        const progress = totalWeight > 0 ? (completedWeight / totalWeight) * 100 : 0;

        return {
            progress: Math.round(progress),
            complete: progress >= 100,
            nextStage: currentStage.nextStage
        };
    }

    /**
     * Event system
     */
    on(event, callback) {
        if (!this.listeners.has(event)) {
            this.listeners.set(event, []);
        }
        this.listeners.get(event).push(callback);
    }

    emit(event, data) {
        if (this.listeners.has(event)) {
            this.listeners.get(event).forEach(callback => callback(data));
        }
    }

    /**
     * Get current system state
     */
    getState() {
        return {
            stage: this.currentStage,
            stageInfo: this.getCurrentStage(),
            coherence: this.coherence,
            metrics: { ...this.metrics },
            capabilities: Array.from(this.capabilities),
            canEvolve: this.canEvolveToNext(),
            progress: this.getEvolutionProgress()
        };
    }

    /**
     * Export for persistence
     */
    export() {
        return {
            currentStage: this.currentStage,
            coherence: this.coherence,
            metrics: { ...this.metrics },
            capabilities: Array.from(this.capabilities),
            history: this.history
        };
    }

    /**
     * Import saved state
     */
    import(data) {
        this.currentStage = data.currentStage;
        this.coherence = data.coherence;
        this.metrics = { ...data.metrics };
        this.capabilities = new Set(data.capabilities);
        this.history = data.history || [];
    }
}

export default EvolutionEngine;
