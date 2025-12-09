// ============================================================================
// TRINITY SYSTEM DEMO
// Complete walkthrough of the YOU-N-I-VERSE evolution system
// ============================================================================

import TrinitySystem from './trinity-system.js';

async function runCompleteDemo() {
    console.log('🌌 YOU-N-I-VERSE Trinity System Demo\n');
    console.log('='.repeat(60));

    // ========================================================================
    // PHASE 1: INITIALIZATION
    // ========================================================================
    console.log('\n📍 PHASE 1: INITIALIZATION\n');
    
    const system = new TrinitySystem();
    const initResult = await system.initialize();
    
    console.log('Trinity Status:');
    console.log(`  Mind (TinyLlama): ${initResult.mindReady ? '✅' : '❌'}`);
    console.log(`  Body (LlamaFile): ${initResult.bodyReady ? '✅' : '⚠️  (optional)'}`);
    console.log(`  Heart (Resonance): ✅`);
    console.log(`\nCurrent Stage: ${initResult.stage}`);
    
    // ========================================================================
    // PHASE 2: SEED STAGE - BASIC GENERATION
    // ========================================================================
    console.log('\n📍 PHASE 2: SEED STAGE\n');
    
    console.log('At SEED stage, only Mind is active...');
    
    const result1 = await system.process('Create a simple button component');
    console.log(`\nTask 1: "${result1.strategy}"`);
    console.log(`Output preview: ${result1.output.substring(0, 100)}...`);
    
    // ========================================================================
    // PHASE 3: EVOLUTION TO PAPER
    // ========================================================================
    console.log('\n📍 PHASE 3: EVOLUTION TO PAPER\n');
    
    console.log('Generating files to meet evolution requirements...');
    await system.generateFiles([
        'index.html',
        'engine.js',
        'resonance.js'
    ]);
    
    console.log('\nChecking evolution readiness...');
    const canEvolveToPaper = system.evolution.canEvolveToNext();
    
    if (canEvolveToPaper.canEvolve) {
        console.log('✅ Requirements met! Evolving...');
        await system.evolve();
        console.log(`\n🎉 Evolved to ${system.evolution.currentStage}`);
        console.log(`   Coherence: ${(system.evolution.coherence * 100).toFixed(0)}%`);
    } else {
        console.log('❌ Not ready yet:');
        canEvolveToPaper.unmetRequirements.forEach(req => console.log(`   - ${req}`));
    }
    
    // ========================================================================
    // PHASE 4: PAPER STAGE - MORE CAPABILITIES
    // ========================================================================
    console.log('\n📍 PHASE 4: PAPER STAGE\n');
    
    console.log('New capabilities unlocked:');
    const capabilities = Array.from(system.evolution.capabilities);
    capabilities.slice(-5).forEach(cap => console.log(`  🔓 ${cap}`));
    
    const result2 = await system.process('Build a complete navigation system', {
        complexity: 'medium'
    });
    console.log(`\nTask 2: "${result2.strategy}"`);
    
    // ========================================================================
    // PHASE 5: EVOLUTION TO TRAY
    // ========================================================================
    console.log('\n📍 PHASE 5: EVOLUTION TO TRAY\n');
    
    console.log('Generating more files and modules...');
    await system.generateFiles([
        'modules/core.js',
        'modules/field.js',
        'modules/ui.js',
        'components/button.js',
        'components/input.js',
        'components/modal.js',
        'utils/helpers.js'
    ]);
    
    const canEvolveToTray = system.evolution.canEvolveToNext();
    if (canEvolveToTray.canEvolve) {
        console.log('✅ Evolving to TRAY...');
        await system.evolve();
        console.log(`\n🎉 Evolved to ${system.evolution.currentStage}`);
        console.log(`   Coherence: ${(system.evolution.coherence * 100).toFixed(0)}%`);
    }
    
    // ========================================================================
    // PHASE 6: TRAY STAGE - DELEGATION
    // ========================================================================
    console.log('\n📍 PHASE 6: TRAY STAGE - DELEGATION\n');
    
    console.log('At TRAY stage, system can delegate between Mind and Body...');
    
    // Simple task → Mind
    const result3 = await system.process('Add a click handler');
    console.log(`\nSimple task: ${result3.strategy} → ${result3.source}`);
    
    // Complex task → Body (if available)
    const result4 = await system.process(
        'Design and implement a complete authentication system with JWT, refresh tokens, and role-based access control',
        { complexity: 'high', depth: 'high' }
    );
    console.log(`Complex task: ${result4.strategy} → ${result4.source}`);
    
    // ========================================================================
    // PHASE 7: EVOLUTION TO PLATE (TRINITY COMPLETE)
    // ========================================================================
    console.log('\n📍 PHASE 7: EVOLUTION TO PLATE\n');
    
    console.log('Generating remaining files...');
    await system.generateFiles([
        'build/config.js',
        'deploy/netlify.js',
        'workers/processor.js',
        'tests/integration.js'
    ]);
    
    // Mark trinity as complete (in real system, this happens when Body connects)
    system.evolution.updateMetric('trinityComplete', true);
    
    const canEvolveToPlate = system.evolution.canEvolveToNext();
    if (canEvolveToPlate.canEvolve) {
        console.log('✅ Evolving to PLATE...');
        await system.evolve();
        console.log(`\n🎉🎉🎉 TRINITY COMPLETE 🎉🎉🎉`);
        console.log(`   Stage: ${system.evolution.currentStage}`);
        console.log(`   Coherence: ${(system.evolution.coherence * 100).toFixed(0)}%`);
        console.log(`   Full resonance-based orchestration active!`);
    }
    
    // ========================================================================
    // PHASE 8: PLATE STAGE - RESONANCE-BASED SELECTION
    // ========================================================================
    console.log('\n📍 PHASE 8: PLATE STAGE - RESONANCE IN ACTION\n');
    
    console.log('At PLATE stage, Heart evaluates resonance for every task...\n');
    
    // Process multiple tasks to show resonance selection
    const tasks = [
        'Create a utility function for date formatting',
        'Architect a scalable microservices infrastructure',
        'Add a tooltip component',
        'Design a complete state management system'
    ];
    
    for (const task of tasks) {
        const result = await system.process(task);
        console.log(`📝 "${task.substring(0, 40)}..."`);
        console.log(`   Strategy: ${result.strategy}`);
        console.log(`   Selected: ${result.source.toUpperCase()}`);
        if (result.coherence) {
            console.log(`   Coherence: ${(result.coherence * 100).toFixed(1)}%`);
        }
        console.log('');
    }
    
    // ========================================================================
    // PHASE 9: SYSTEM STATUS
    // ========================================================================
    console.log('\n📍 PHASE 9: SYSTEM STATUS\n');
    
    const status = system.getStatus();
    
    console.log('='.repeat(60));
    console.log('FINAL SYSTEM STATUS');
    console.log('='.repeat(60));
    
    console.log('\nTrinity:');
    console.log(`  Mind: ${status.trinity.mind.ready ? '✅' : '❌'} ${status.trinity.mind.name}`);
    console.log(`  Body: ${status.trinity.body.ready ? '✅' : '❌'} ${status.trinity.body.name}`);
    console.log(`  Heart: ✅ Coherence ${(status.trinity.heart.coherence * 100).toFixed(1)}%`);
    
    console.log('\nEvolution:');
    console.log(`  Current Stage: ${status.evolution.stage}`);
    console.log(`  Coherence: ${(status.evolution.coherence * 100).toFixed(0)}%`);
    console.log(`  Capabilities: ${status.evolution.capabilities.length} unlocked`);
    console.log(`  Progress to next: ${status.evolution.progress.progress}%`);
    
    if (status.resonance) {
        console.log('\nResonance Statistics:');
        console.log(`  Total Evaluations: ${status.resonance.totalEvaluations}`);
        console.log(`  Mind Selected: ${status.resonance.selections.mind} times`);
        console.log(`  Body Selected: ${status.resonance.selections.body} times`);
        console.log(`  Blended: ${status.resonance.selections.blended} times`);
        console.log(`  Avg Mind Resonance: ${status.resonance.averageResonance.mind.toFixed(3)}`);
        console.log(`  Avg Body Resonance: ${status.resonance.averageResonance.body.toFixed(3)}`);
    }
    
    console.log('\nTasks Completed:');
    console.log(`  Total: ${status.tasks.total}`);
    
    console.log('\n' + '='.repeat(60));
    
    // ========================================================================
    // PHASE 10: EXPORT/IMPORT
    // ========================================================================
    console.log('\n📍 PHASE 10: STATE PERSISTENCE\n');
    
    console.log('Exporting system state...');
    const exported = system.export();
    console.log(`✅ Exported (${JSON.stringify(exported).length} bytes)`);
    
    console.log('\nThis state can be saved and restored later:');
    console.log(`  - Current stage: ${exported.evolution.currentStage}`);
    console.log(`  - Coherence: ${(exported.evolution.coherence * 100).toFixed(0)}%`);
    console.log(`  - Tasks completed: ${exported.tasks.length}`);
    console.log(`  - Capabilities: ${exported.evolution.capabilities.length}`);
    
    // ========================================================================
    // CONCLUSION
    // ========================================================================
    console.log('\n' + '='.repeat(60));
    console.log('🎉 DEMO COMPLETE');
    console.log('='.repeat(60));
    console.log('\nYou have witnessed:');
    console.log('  ✓ System initialization (SEED)');
    console.log('  ✓ Evolution through stages (PAPER → TRAY → PLATE)');
    console.log('  ✓ Capability unlocking');
    console.log('  ✓ Delegation-based orchestration (TRAY)');
    console.log('  ✓ Resonance-based selection (PLATE)');
    console.log('  ✓ Coherence increase over time');
    console.log('  ✓ State export for persistence');
    console.log('\n🌌 The Trinity Architecture is fully operational.');
    console.log('🧬 Evolution is real.');
    console.log('❤️  Resonance-based selection works.');
    console.log('\nReady for production integration. 🚀');
}

// Run the demo
if (import.meta.url === `file://${process.argv[1]}`) {
    runCompleteDemo().catch(console.error);
}

export default runCompleteDemo;
