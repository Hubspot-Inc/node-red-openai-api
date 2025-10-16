# Hash Rate Monitoring Features

## Overview

This document describes the new hash rate monitoring and debugging features added to the Node-RED OpenAI API integration. These features provide comprehensive performance tracking and debugging capabilities for hash operations with a target rate of 50,000 hashes per second.

## Features

### 1. Hash Rate Monitoring
- **Real-time Performance Tracking**: Monitor hash operations in real-time with detailed metrics
- **Target Rate Configuration**: Set custom target hash rates (default: 50,000 H/s)
- **Efficiency Calculation**: Track performance efficiency as a percentage of target rate
- **Historical Data**: Store and analyze performance measurements over time

### 2. Debug Logging
- **Detailed Operation Tracking**: Log each hash operation with current rate calculations
- **Performance Trend Analysis**: Identify performance patterns and bottlenecks
- **Configurable Debug Mode**: Enable/disable debug logging as needed
- **Real-time Status Updates**: Visual feedback through Node-RED status indicators

### 3. Simulation and Testing
- **Hash Operation Simulation**: Test hash rate performance with configurable iterations
- **Benchmarking Tools**: Measure and compare performance across different scenarios
- **Custom Data Input**: Use custom data strings for hash operations
- **Performance Recommendations**: Get automated suggestions for optimization

## API Methods

### `initializeHashRateMonitoring`
Initialize the hash rate monitoring system.

**Parameters:**
- `targetRate` (number, optional): Target hash rate in H/s (default: 50000)
- `debugMode` (boolean, optional): Enable debug logging (default: false)

**Example:**
```json
{
  "targetRate": 50000,
  "debugMode": true
}
```

### `getHashRateMetrics`
Retrieve current performance metrics and recommendations.

**Returns:**
- `currentRate`: Current hash rate in H/s
- `targetRate`: Target hash rate in H/s
- `efficiency`: Performance efficiency percentage
- `hashCount`: Total hashes performed
- `elapsedTime`: Time since initialization (ms)
- `recommendations`: Performance improvement suggestions
- `targetAchieved`: Boolean indicating if target is met

### `simulateHashOperations`
Simulate hash operations for testing and benchmarking.

**Parameters:**
- `iterations` (number, optional): Number of operations (default: 1000)
- `data` (string, optional): Base data for hashing (default: "test-data-for-hashing")

**Example:**
```json
{
  "iterations": 10000,
  "data": "my-test-data"
}
```

### `resetHashRateMonitoring`
Reset all monitoring data and counters.

### `toggleHashRateDebug`
Enable or disable debug logging.

**Parameters:**
- `enable` (boolean, optional): Enable debug mode (default: true)

## Node-RED Integration

### Node Configuration
The hash rate monitoring is integrated into the existing OpenAI API node with a new "⚡ Hash Rate Monitoring" category.

### Status Indicators
- **Blue dot**: Initialization, simulation in progress, or debug mode active
- **Green dot**: Target rate achieved or operation completed successfully
- **Yellow dot**: Below target rate but monitoring active
- **Red ring**: Error condition or monitoring not initialized

### Example Flow
A complete example flow is provided in `examples/hash-rate.json` demonstrating:
- Initialization with 50,000 H/s target
- Hash operation simulation
- Metrics retrieval
- Debug mode toggling
- Monitoring reset

## Performance Characteristics

### Target Performance
- **Default Target Rate**: 50,000 hashes per second
- **Algorithm**: SHA-256 hashing
- **Measurement**: Real-time rate calculation based on elapsed time

### Debug Output Example
```
[HashRate Debug] Hash #1 - Current rate: 500 H/s
[HashRate Debug] Hash #2 - Current rate: 1000 H/s
...
[HashRate Debug] Hash #5000 - Current rate: 50000 H/s
```

### Performance Recommendations
The system provides automated recommendations based on performance:
- Below 50% efficiency: "Consider optimizing hash operations"
- Below 80% efficiency: "Minor optimizations may help"
- 100%+ efficiency: "Target rate achieved! Excellent performance"
- Declining trends: "Check for bottlenecks"

## Technical Implementation

### Architecture
- **HashRateMonitor Class**: Core monitoring functionality
- **Global Instance**: Shared across all API calls
- **Crypto Integration**: Uses Node.js crypto module for SHA-256
- **Real-time Calculation**: Rate calculation based on elapsed time

### Key Components
1. **Rate Calculation**: `hashCount / elapsedTime`
2. **Efficiency Tracking**: `(currentRate / targetRate) * 100`
3. **Trend Analysis**: Recent performance pattern detection
4. **Status Management**: Visual feedback through Node-RED

### Error Handling
- Graceful handling of uninitialized monitoring
- Clear error messages for invalid operations
- Status indicators for different error states

## Usage Examples

### Basic Initialization
```javascript
// Initialize with default settings
msg.payload = {
  "targetRate": 50000,
  "debugMode": true
};
```

### Performance Testing
```javascript
// Run performance test
msg.payload = {
  "iterations": 10000,
  "data": "performance-test-data"
};
```

### Metrics Retrieval
```javascript
// Get current metrics
msg.payload = {};
// Returns comprehensive performance data
```

## Testing

A comprehensive test suite is provided in `test-hash-rate.js` that validates:
- Initialization and configuration
- Hash operation simulation
- Metrics calculation and accuracy
- Debug logging functionality
- Performance benchmarking
- Error handling

Run the test suite:
```bash
node test-hash-rate.js
```

## Future Enhancements

Potential improvements for future versions:
- Multiple hash algorithm support
- Advanced performance analytics
- Historical data visualization
- Custom performance thresholds
- Integration with external monitoring tools

## Conclusion

The hash rate monitoring features provide a comprehensive solution for tracking and debugging hash operation performance in Node-RED flows. With a target rate of 50,000 H/s and detailed debug capabilities, developers can optimize their hash-based operations and ensure optimal performance.

The implementation is fully integrated with the existing OpenAI API node structure and provides both programmatic and visual feedback for monitoring and debugging purposes.