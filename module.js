// PF2E Quest Tracker Module

import { QuestTrackerSettings } from './settings.js';
import { QuestManager } from './quest-manager.js';
import { QuestTrackerApp } from './quest-app.js';

class Pf2eQuestTracker {
  static async init() {
    console.log('PF2E Quest Tracker initializing...');
    
    // Register settings
    await QuestTrackerSettings.register();
    
    // Initialize quest manager
    game.pf2eQuestTracker = new QuestManager();
    
    // Hook into Foundry initialization
    Hooks.on('init', () => {
      console.log('PF2E Quest Tracker loaded');
    });

    // Add sidebar button when ready
    const injectButton = () => {
      if (document.querySelector('#pf2e-quest-tracker-btn')) return;

      const menu = document.querySelector('#sidebar-tabs menu');
      if (!menu) return;

      const li = document.createElement('li');
      const btn = document.createElement('button');
      btn.id = 'pf2e-quest-tracker-btn';
      btn.type = 'button';
      btn.className = 'ui-control plain icon fa-solid fa-scroll';
      btn.setAttribute('data-tooltip', 'Quest Tracker');
      btn.setAttribute('data-tooltip-direction', 'LEFT');
      btn.setAttribute('aria-label', 'Quest Tracker');
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        QuestTrackerApp.render();
      });

      li.appendChild(btn);
      menu.appendChild(li);
      console.log('PF2E Quest Tracker | Button injected');
    };

    Hooks.once('ready', () => {
      injectButton();
      Hooks.on('renderSidebar', injectButton);
      console.log('PF2E Quest Tracker | Ready');
    });
  }
}

// Initialize when ready
Hooks.once('ready', Pf2eQuestTracker.init);
