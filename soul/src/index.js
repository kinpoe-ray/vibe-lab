/**
 * Vibe Soul - Digital Essence Explorer
 * 
 * This module explores the concept of "vibe" and "soul" in digital spaces,
 * examining how personality and character emerge from technology interactions.
 */

class VibeSoul {
  constructor(config = {}) {
    this.config = {
      sensitivity: config.sensitivity || 0.8,
      resonance: config.resonance || 0.7,
      authenticity: config.authenticity || 0.9,
      ...config
    };
    
    this.vibeRegistry = new Map();
    this.soulAttributes = new Set(['authenticity', 'meaning', 'connection', 'character']);
    
    console.log('Vibe Soul initialized with config:', this.config);
  }

  /**
   * Capture a moment of digital essence
   */
  captureVibe(context, intensity = 1.0) {
    const vibe = {
      id: this.generateId(),
      timestamp: new Date().toISOString(),
      context,
      intensity,
      resonance: this.calculateResonance(context),
      attributes: this.extractAttributes(context)
    };

    this.vibeRegistry.set(vibe.id, vibe);
    console.log(`Vibe captured: ${vibe.context} (Intensity: ${vibe.intensity})`);
    
    return vibe;
  }

  /**
   * Calculate the resonance of a given context
   */
  calculateResonance(context) {
    // Simple algorithm to determine resonance
    const factors = {
      emotional: context.includes('emotion') || context.includes('feel') ? 0.8 : 0.3,
      creative: context.includes('create') || context.includes('art') ? 0.7 : 0.2,
      social: context.includes('community') || context.includes('connect') ? 0.6 : 0.1,
      meaningful: context.includes('purpose') || context.includes('meaning') ? 0.9 : 0.4
    };
    
    const avgResonance = Object.values(factors).reduce((sum, val) => sum + val, 0) / Object.keys(factors).length;
    return Math.min(avgResonance, 1.0);
  }

  /**
   * Extract attributes from context
   */
  extractAttributes(context) {
    const attributes = [];
    
    for (const attr of this.soulAttributes) {
      if (context.toLowerCase().includes(attr)) {
        attributes.push(attr);
      }
    }
    
    return attributes;
  }

  /**
   * Find vibes that match certain criteria
   */
  findVibes(filterFn) {
    const matches = [];
    
    for (const [id, vibe] of this.vibeRegistry.entries()) {
      if (filterFn(vibe)) {
        matches.push(vibe);
      }
    }
    
    return matches;
  }

  /**
   * Get the overall soul signature
   */
  getSoulSignature() {
    const totalVibes = this.vibeRegistry.size;
    if (totalVibes === 0) {
      return {
        authenticity: this.config.authenticity,
        meaningDensity: 0,
        connectionStrength: 0,
        creativeFlow: 0
      };
    }

    let totalMeaning = 0;
    let totalConnection = 0;
    let totalCreative = 0;

    for (const vibe of this.vibeRegistry.values()) {
      totalMeaning += vibe.attributes.includes('meaning') ? 1 : 0;
      totalConnection += vibe.attributes.includes('connection') ? 1 : 0;
      totalCreative += vibe.attributes.includes('character') ? 1 : 0;
    }

    return {
      authenticity: this.config.authenticity,
      meaningDensity: totalMeaning / totalVibes,
      connectionStrength: totalConnection / totalVibes,
      creativeFlow: totalCreative / totalVibes
    };
  }

  generateId() {
    return Math.random().toString(36).substr(2, 9);
  }

  /**
   * Serialize the current state
   */
  toJSON() {
    return {
      config: this.config,
      vibeCount: this.vibeRegistry.size,
      soulSignature: this.getSoulSignature()
    };
  }
}

// Example usage
if (require.main === module) {
  console.log('🧪 Starting Vibe Soul Experiment...\n');
  
  const vibeSoul = new VibeSoul({
    sensitivity: 0.85,
    resonance: 0.75
  });
  
  // Capture some sample vibes
  vibeSoul.captureVibe("Collaborating with AI feels surprisingly authentic", 0.9);
  vibeSoul.captureVibe("Creating meaningful connections in digital spaces", 0.85);
  vibeSoul.captureVibe("Artistic expression through code", 0.92);
  vibeSoul.captureVibe("Building community with shared purpose", 0.88);
  
  console.log('\n📊 Soul Signature:');
  console.log(JSON.stringify(vibeSoul.getSoulSignature(), null, 2));
  
  console.log('\n🔍 Sample Vibe Search (high intensity):');
  const intenseVibes = vibeSoul.findVibes(v => v.intensity > 0.85);
  console.log(intenseVibes.map(v => ({ context: v.context, intensity: v.intensity })));
  
  console.log('\n✨ Vibe Soul experiment completed!');
}

module.exports = VibeSoul;