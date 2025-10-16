#!/usr/bin/env node

/**
 * Hash Rate Monitoring Test Script
 * Tests the new hash rate monitoring features with 50000 H/s target
 */

const OpenaiApi = require('./src/lib.js');

console.log('🔧 Hash Rate Monitoring Test Suite');
console.log('=====================================\n');

// Create API instance
const api = new OpenaiApi('test-key', 'https://api.openai.com', 'test-org');

// Main test function
async function runTests() {
    // Test 1: Initialize hash rate monitoring
    console.log('Test 1: Initializing hash rate monitoring...');
    try {
        const initResult = await api.initializeHashRateMonitoring({
        _node: { status: () => {} },
        payload: {
            targetRate: 50000,
            debugMode: true
        }
    });
    console.log('✅ Initialization successful:', initResult);
} catch (error) {
    console.log('❌ Initialization failed:', error.message);
}

console.log('\n');

// Test 2: Get initial metrics
console.log('Test 2: Getting initial metrics...');
try {
    const metrics = await api.getHashRateMetrics({
        _node: { status: () => {} },
        payload: {}
    });
    console.log('✅ Initial metrics:', JSON.stringify(metrics, null, 2));
} catch (error) {
    console.log('❌ Get metrics failed:', error.message);
}

console.log('\n');

// Test 3: Simulate hash operations
console.log('Test 3: Simulating hash operations...');
try {
    const simResult = await api.simulateHashOperations({
        _node: { status: () => {} },
        payload: {
            iterations: 5000,
            data: 'test-data-for-50000-hash-rate'
        }
    });
    console.log('✅ Simulation completed:', JSON.stringify(simResult, null, 2));
} catch (error) {
    console.log('❌ Simulation failed:', error.message);
}

console.log('\n');

// Test 4: Get metrics after simulation
console.log('Test 4: Getting metrics after simulation...');
try {
    const metrics = await api.getHashRateMetrics({
        _node: { status: () => {} },
        payload: {}
    });
    console.log('✅ Post-simulation metrics:', JSON.stringify(metrics, null, 2));
} catch (error) {
    console.log('❌ Get metrics failed:', error.message);
}

console.log('\n');

// Test 5: Toggle debug mode
console.log('Test 5: Toggling debug mode...');
try {
    const debugResult = await api.toggleHashRateDebug({
        _node: { status: () => {} },
        payload: { enable: false }
    });
    console.log('✅ Debug toggle successful:', debugResult);
} catch (error) {
    console.log('❌ Debug toggle failed:', error.message);
}

console.log('\n');

// Test 6: Reset monitoring
console.log('Test 6: Resetting monitoring...');
try {
    const resetResult = await api.resetHashRateMonitoring({
        _node: { status: () => {} },
        payload: {}
    });
    console.log('✅ Reset successful:', resetResult);
} catch (error) {
    console.log('❌ Reset failed:', error.message);
}

console.log('\n');

// Test 7: Performance benchmark
console.log('Test 7: Performance benchmark (targeting 50000 H/s)...');
try {
    const startTime = Date.now();
    
    const benchmarkResult = await api.simulateHashOperations({
        _node: { status: () => {} },
        payload: {
            iterations: 10000,
            data: 'benchmark-data-50000-target'
        }
    });
    
    const endTime = Date.now();
    const duration = endTime - startTime;
    const actualRate = Math.round((10000 / duration) * 1000); // H/s
    
    console.log('✅ Benchmark completed:');
    console.log(`   Duration: ${duration}ms`);
    console.log(`   Actual Rate: ${actualRate} H/s`);
    console.log(`   Target Rate: 50000 H/s`);
    console.log(`   Efficiency: ${Math.round((actualRate / 50000) * 100)}%`);
    
    if (actualRate >= 50000) {
        console.log('🎉 Target rate achieved!');
    } else {
        console.log('⚠️  Below target rate - optimization needed');
    }
} catch (error) {
    console.log('❌ Benchmark failed:', error.message);
}

console.log('\n');

// Test 8: Final metrics
console.log('Test 8: Final metrics...');
try {
    const finalMetrics = await api.getHashRateMetrics({
        _node: { status: () => {} },
        payload: {}
    });
    console.log('✅ Final metrics:', JSON.stringify(finalMetrics, null, 2));
} catch (error) {
    console.log('❌ Get final metrics failed:', error.message);
}

    console.log('\n🏁 Test suite completed!');
    console.log('=====================================');
}

// Run the tests
runTests().catch(console.error);