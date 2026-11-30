// PF2E Quest Tracker Module

import { QuestTrackerSettings } from './settings.js';
import { QuestManager } from './quest-manager.js';

class Pf2eQuestTracker {
  static async init() {
    console.log('PF2E Quest Tracker initializing...');
    
    // Register settings
    await QuestTrackerSettings.register();
    
    // Hook into Foundry initialization
    Hooks.on('init', () => {
      console.log('PF2E Quest Tracker loaded');
    });
  }
}

// Initialize when ready
Hooks.once('ready', Pf2eQuestTracker.init);
