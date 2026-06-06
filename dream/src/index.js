/**
 * Vibe Dream - Digital Dreamscape Explorer
 * 
 * This module explores the dream-like aspects of digital experiences,
 * capturing imagination, vision, and possibilities in our digital ecosystem.
 */

class VibeDream {
  constructor(config = {}) {
    this.config = {
      imaginationLevel: config.imaginationLevel || 0.8,
      visionClarity: config.visionClarity || 0.7,
      inspirationThreshold: config.inspirationThreshold || 0.6,
      ...config
    };
    
    this.dreamRegistry = new Map();
    this.dreamTypes = ['visionary', 'aspirational', 'imaginative', 'possibility', 'inspirational'];
    
    console.log('Vibe Dream initialized with config:', this.config);
  }

  /**
   * Capture a dream or vision
   */
  captureDream(description, intensity = 1.0, type = 'imaginative') {
    const dream = {
      id: this.generateId(),
      timestamp: new Date().toISOString(),
      description,
      intensity,
      type,
      clarity: this.calculateClarity(description),
      inspirationScore: this.calculateInspiration(description)
    };

    this.dreamRegistry.set(dream.id, dream);
    console.log(`Dream captured: ${dream.description.substring(0, 60)}... (Intensity: ${dream.intensity}, Type: ${dream.type})`);
    
    return dream;
  }

  /**
   * Calculate the clarity of a dream/vision
   */
  calculateClarity(description) {
    const clarityFactors = {
      specific: description.includes('specific') || description.includes('detail') ? 0.8 : 0.3,
      actionable: description.includes('implement') || description.includes('build') ? 0.7 : 0.2,
      measurable: description.includes('measure') || description.includes('track') ? 0.6 : 0.1,
      inspiring: description.includes('inspire') || description.includes('motivate') ? 0.9 : 0.4
    };
    
    const avgClarity = Object.values(clarityFactors).reduce((sum, val) => sum + val, 0) / Object.keys(clarityFactors).length;
    return Math.min(avgClarity, 1.0);
  }

  /**
   * Calculate inspiration score
   */
  calculateInspiration(description) {
    const inspirationWords = [
      'innovate', 'create', 'transform', 'revolutionize', 'inspire', 
      'breakthrough', 'disrupt', 'elevate', 'enhance', 'empower'
    ];
    
    const lowerDesc = description.toLowerCase();
    const matchedWords = inspirationWords.filter(word => lowerDesc.includes(word)).length;
    return Math.min(matchedWords / inspirationWords.length * 2, 1.0); // Boost for multiple matches
  }

  /**
   * Find dreams matching criteria
   */
  findDreams(filterFn) {
    const matches = [];
    
    for (const [id, dream] of this.dreamRegistry.entries()) {
      if (filterFn(dream)) {
        matches.push(dream);
      }
    }
    
    return matches;
  }

  /**
   * Generate a random dream based on parameters
   */
  generateRandomDream(params = {}) {
    const adjectives = ['visionary', 'innovative', 'transformative', 'revolutionary', 'groundbreaking', 'inspiring'];
    const subjects = ['AI assistants', 'digital communities', 'creative tools', 'collaborative spaces', 'learning platforms'];
    const verbs = ['empower', 'connect', 'inspire', 'facilitate', 'enhance', 'transform'];
    const objects = ['human potential', 'creative expression', 'meaningful connections', 'knowledge sharing', 'problem solving'];

    const adj = params.adjective || adjectives[Math.floor(Math.random() * adjectives.length)];
    const subject = params.subject || subjects[Math.floor(Math.random() * subjects.length)];
    const verb = params.verb || verbs[Math.floor(Math.random() * verbs.length)];
    const obj = params.object || objects[Math.floor(Math.random() * objects.length)];

    const description = `${adj} ${subject} that ${verb} ${obj}`;
    const intensity = params.intensity || 0.7 + Math.random() * 0.3;
    const type = params.type || this.dreamTypes[Math.floor(Math.random() * this.dreamTypes.length)];

    return this.captureDream(description, intensity, type);
  }

  /**
   * Get dream statistics
   */
  getDreamStats() {
    const totalDreams = this.dreamRegistry.size;
    if (totalDreams === 0) {
      return {
        totalDreams: 0,
        averageIntensity: 0,
        averageClarity: 0,
        averageInspiration: 0,
        typeDistribution: {}
      };
    }

    let totalIntensity = 0;
    let totalClarity = 0;
    let totalInspiration = 0;
    const typeCounts = {};

    for (const dream of this.dreamRegistry.values()) {
      totalIntensity += dream.intensity;
      totalClarity += dream.clarity;
      totalInspiration += dream.inspirationScore;
      
      typeCounts[dream.type] = (typeCounts[dream.type] || 0) + 1;
    }

    return {
      totalDreams,
      averageIntensity: totalIntensity / totalDreams,
      averageClarity: totalClarity / totalDreams,
      averageInspiration: totalInspiration / totalDreams,
      typeDistribution: typeCounts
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
      dreamCount: this.dreamRegistry.size,
      stats: this.getDreamStats()
    };
  }
}

// Example usage
if (require.main === module) {
  console.log('💭 Starting Vibe Dream Exploration...\n');
  
  const vibeDream = new VibeDream({
    imaginationLevel: 0.9,
    visionClarity: 0.8
  });
  
  // Capture some sample dreams
  vibeDream.captureDream("AI assistants that understand emotional context and respond with empathy", 0.95, "visionary");
  vibeDream.captureDream("Digital communities where everyone belongs and contributes meaningfully", 0.88, "aspirational");
  vibeDream.captureDream("Creative tools that adapt to your workflow and enhance your capabilities", 0.92, "imaginative");
  vibeDream.captureDream("Platforms that make complex problem-solving accessible to everyone", 0.85, "possibility");
  
  // Generate some random dreams
  console.log("\n--- Generating Random Dreams ---");
  for (let i = 0; i < 3; i++) {
    vibeDream.generateRandomDream();
  }
  
  console.log('\n📊 Dream Statistics:');
  console.log(JSON.stringify(vibeDream.getDreamStats(), null, 2));
  
  console.log('\n🔍 Inspirational Dreams (>0.7 inspiration):');
  const inspirationalDreams = vibeDream.findDreams(d => d.inspirationScore > 0.7);
  console.log(inspirationalDreams.map(d => ({ description: d.description, inspiration: d.inspirationScore })));
  
  console.log('\n✨ Vibe Dream exploration completed!');
}

module.exports = VibeDream;