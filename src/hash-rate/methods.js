const crypto = require('crypto');

// Hash rate monitoring and performance tracking
class HashRateMonitor {
  constructor(targetRate = 50000) {
    this.targetRate = targetRate;
    this.currentRate = 0;
    this.hashCount = 0;
    this.startTime = Date.now();
    this.measurements = [];
    this.debugMode = false;
  }

  // Enable debug logging
  enableDebug() {
    this.debugMode = true;
    console.log(`[HashRate Debug] Debug mode enabled. Target rate: ${this.targetRate} H/s`);
  }

  // Disable debug logging
  disableDebug() {
    this.debugMode = false;
  }

  // Calculate hash rate based on elapsed time
  calculateHashRate() {
    const elapsed = (Date.now() - this.startTime) / 1000; // Convert to seconds
    if (elapsed > 0) {
      this.currentRate = Math.round(this.hashCount / elapsed);
    }
    return this.currentRate;
  }

  // Record a hash operation
  recordHash() {
    this.hashCount++;
    const currentRate = this.calculateHashRate();
    
    if (this.debugMode) {
      console.log(`[HashRate Debug] Hash #${this.hashCount} - Current rate: ${currentRate} H/s`);
    }

    // Store measurement for analysis
    this.measurements.push({
      timestamp: Date.now(),
      hashCount: this.hashCount,
      rate: currentRate
    });

    return currentRate;
  }

  // Get current performance metrics
  getMetrics() {
    const currentRate = this.calculateHashRate();
    const efficiency = this.targetRate > 0 ? (currentRate / this.targetRate) * 100 : 0;
    
    return {
      currentRate,
      targetRate: this.targetRate,
      efficiency: Math.round(efficiency * 100) / 100,
      hashCount: this.hashCount,
      elapsedTime: Date.now() - this.startTime,
      measurements: this.measurements
    };
  }

  // Reset monitoring
  reset() {
    this.hashCount = 0;
    this.startTime = Date.now();
    this.measurements = [];
    this.currentRate = 0;
    
    if (this.debugMode) {
      console.log('[HashRate Debug] Monitor reset');
    }
  }

  // Check if target rate is achieved
  isTargetAchieved() {
    return this.calculateHashRate() >= this.targetRate;
  }

  // Get performance recommendations
  getRecommendations() {
    const metrics = this.getMetrics();
    const recommendations = [];

    if (metrics.efficiency < 50) {
      recommendations.push('Performance is below 50% of target. Consider optimizing hash operations.');
    } else if (metrics.efficiency < 80) {
      recommendations.push('Performance is below 80% of target. Minor optimizations may help.');
    } else if (metrics.efficiency >= 100) {
      recommendations.push('Target rate achieved! Excellent performance.');
    }

    if (metrics.measurements.length > 10) {
      const recentRates = metrics.measurements.slice(-10).map(m => m.rate);
      const avgRecentRate = recentRates.reduce((a, b) => a + b, 0) / recentRates.length;
      
      if (avgRecentRate < metrics.targetRate * 0.9) {
        recommendations.push('Recent performance trend shows declining rates. Check for bottlenecks.');
      }
    }

    return recommendations;
  }
}

// Global hash rate monitor instance
let globalHashRateMonitor = null;

// Initialize hash rate monitoring
function initializeHashRateMonitoring(parameters) {
  const { _node, payload } = parameters;
  
  const targetRate = payload?.targetRate || 50000;
  const debugMode = payload?.debugMode || false;
  
  globalHashRateMonitor = new HashRateMonitor(targetRate);
  
  if (debugMode) {
    globalHashRateMonitor.enableDebug();
  }

  _node.status({
    fill: "blue",
    shape: "dot",
    text: `Hash rate monitoring initialized (target: ${targetRate} H/s)`
  });

  return {
    message: 'Hash rate monitoring initialized',
    targetRate,
    debugMode
  };
}

// Get current hash rate metrics
function getHashRateMetrics(parameters) {
  const { _node } = parameters;
  
  if (!globalHashRateMonitor) {
    _node.status({
      fill: "red",
      shape: "ring",
      text: "Hash rate monitoring not initialized"
    });
    throw new Error('Hash rate monitoring not initialized. Call initializeHashRateMonitoring first.');
  }

  const metrics = globalHashRateMonitor.getMetrics();
  const recommendations = globalHashRateMonitor.getRecommendations();

  _node.status({
    fill: globalHashRateMonitor.isTargetAchieved() ? "green" : "yellow",
    shape: "dot",
    text: `${metrics.currentRate} H/s (${metrics.efficiency}% of target)`
  });

  return {
    ...metrics,
    recommendations,
    targetAchieved: globalHashRateMonitor.isTargetAchieved()
  };
}

// Simulate hash operations for testing
function simulateHashOperations(parameters) {
  const { _node, payload } = parameters;
  
  if (!globalHashRateMonitor) {
    _node.status({
      fill: "red",
      shape: "ring",
      text: "Hash rate monitoring not initialized"
    });
    throw new Error('Hash rate monitoring not initialized. Call initializeHashRateMonitoring first.');
  }

  const iterations = payload?.iterations || 1000;
  const data = payload?.data || 'test-data-for-hashing';
  
  _node.status({
    fill: "blue",
    shape: "dot",
    text: `Simulating ${iterations} hash operations...`
  });

  const startTime = Date.now();
  
  for (let i = 0; i < iterations; i++) {
    // Simulate hash operation
    const hash = crypto.createHash('sha256');
    hash.update(data + i);
    hash.digest('hex');
    
    // Record the hash operation
    globalHashRateMonitor.recordHash();
  }

  const endTime = Date.now();
  const duration = endTime - startTime;
  const metrics = globalHashRateMonitor.getMetrics();

  _node.status({
    fill: globalHashRateMonitor.isTargetAchieved() ? "green" : "yellow",
    shape: "dot",
    text: `Completed ${iterations} operations in ${duration}ms`
  });

  return {
    iterations,
    duration,
    ...metrics,
    recommendations: globalHashRateMonitor.getRecommendations()
  };
}

// Reset hash rate monitoring
function resetHashRateMonitoring(parameters) {
  const { _node } = parameters;
  
  if (!globalHashRateMonitor) {
    _node.status({
      fill: "red",
      shape: "ring",
      text: "Hash rate monitoring not initialized"
    });
    throw new Error('Hash rate monitoring not initialized.');
  }

  globalHashRateMonitor.reset();

  _node.status({
    fill: "blue",
    shape: "dot",
    text: "Hash rate monitoring reset"
  });

  return {
    message: 'Hash rate monitoring reset',
    timestamp: Date.now()
  };
}

// Toggle debug mode
function toggleHashRateDebug(parameters) {
  const { _node, payload } = parameters;
  
  if (!globalHashRateMonitor) {
    _node.status({
      fill: "red",
      shape: "ring",
      text: "Hash rate monitoring not initialized"
    });
    throw new Error('Hash rate monitoring not initialized.');
  }

  const enableDebug = payload?.enable !== false; // Default to true if not specified
  
  if (enableDebug) {
    globalHashRateMonitor.enableDebug();
    _node.status({
      fill: "blue",
      shape: "dot",
      text: "Debug mode enabled"
    });
  } else {
    globalHashRateMonitor.disableDebug();
    _node.status({
      fill: "blue",
      shape: "dot",
      text: "Debug mode disabled"
    });
  }

  return {
    message: `Debug mode ${enableDebug ? 'enabled' : 'disabled'}`,
    debugMode: enableDebug,
    timestamp: Date.now()
  };
}

module.exports = {
  initializeHashRateMonitoring,
  getHashRateMetrics,
  simulateHashOperations,
  resetHashRateMonitoring,
  toggleHashRateDebug
};