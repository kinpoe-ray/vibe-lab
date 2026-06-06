/**
 * Basic Example: Vibe Soul in Action
 * 
 * Demonstrates core Vibe Soul concepts
 */

const VibeSoul = require('../src/index');

console.log('🌟 Vibe Soul - Basic Example\n');

// Initialize Vibe Soul with custom configuration
const vibeSoul = new VibeSoul({
  sensitivity: 0.8,
  resonance: 0.75,
  authenticity: 0.9
});

console.log('\n--- Capturing Digital Vibes ---');

// Capture various types of vibes
const vibes = [
  "The warm feeling when code finally works after hours of debugging",
  "Authentic conversations with AI that feel genuinely helpful",
  "Creative flow state while designing digital experiences",
  "Meaningful connections formed in virtual communities",
  "The satisfaction of solving complex problems elegantly",
  "Peaceful productivity in well-designed digital spaces",
  "Joy of discovery when finding elegant solutions",
  "Sense of belonging in inclusive online communities"
];

vibes.forEach(vibe => {
  vibeSoul.captureVibe(vibe, 0.8 + Math.random() * 0.2);
});

console.log('\n--- Soul Analysis ---');

// Analyze the collected vibes
const soulSignature = vibeSoul.getSoulSignature();
console.log('Soul Signature:', soulSignature);

console.log('\n--- High-Resonance Vibes ---');
const highResonanceVibes = vibeSoul.findVibes(v => v.resonance > 0.5);
highResonanceVibes.forEach(v => {
  console.log(`"${v.context}" - Resonance: ${v.resonance.toFixed(2)}, Intensity: ${v.intensity.toFixed(2)}`);
});

console.log('\n--- Vibes with Meaning Attribute ---');
const meaningfulVibes = vibeSoul.findVibes(v => v.attributes.includes('meaning'));
meaningfulVibes.forEach(v => {
  console.log(`"${v.context}"`);
});

console.log('\n--- Vibe Statistics ---');
console.log(`Total vibes captured: ${vibeSoul.vibeRegistry.size}`);
console.log(`Average intensity: ${(Array.from(vibeSoul.vibeRegistry.values()).reduce((sum, v) => sum + v.intensity, 0) / vibeSoul.vibeRegistry.size).toFixed(2)}`);

console.log('\n✨ Vibe Soul basic example completed!');