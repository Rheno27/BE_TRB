import { states } from './mrpModel.js';
import { calculateTotalReward } from './mrpEvaluator.js';

function runBookingSimulation() {
  const path = [...states]; // simulasi jalur penuh
  console.log('=== Simulasi Jalur Booking dengan MRP ===');

  for (let i = 0; i < path.length - 1; i++) {
    console.log(`Langkah ${i + 1}: ${path[i]} -> ${path[i + 1]}`);
  }

  const totalReward = calculateTotalReward(path);
  console.log('\nTotal Reward Jalur:', totalReward);
}

runBookingSimulation();
