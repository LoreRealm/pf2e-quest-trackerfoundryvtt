// PF2E Quest Tracker Module

import { QuestTrackerSettings } from './settings.js';
import { QuestManager } from './quest-manager.js';
import { QuestTrackerApp } from './quest-app.js';

console.groupCollapsed('%c PF2E Quest Tracker %c Loading...', 'background: #7c3aed; color: white; padding: 2px 6px; border-radius: 4px;', 'background: #transparent; color: inherit;');
console.log('PF2E Quest Tracker loading...');

// API key validation
const validateApiKey = () => {
  const storedKey = game.settings.get('pf2e-quest-tracker', 'apiKey');
  const expectedKey = game.settings.get('pf2e-quest-tracker', 'expectedApiKey');
  
  if (!storedKey || !expectedKey) return false;
  return storedKey === expectedKey;
};

// Register settings during Foundry's init hook
Hooks.on('init', () => {
  console.log('%c PF2E Quest Tracker %c Init hook fired', 'background: #7c3aed; color: white; padding: 2px 6px; border-radius: 4px;', 'color: #10b981;');
  try {
    QuestTrackerSettings.register();
    game.pf2eQuestTracker = new QuestManager();
    console.log('%c PF2E Quest Tracker %c Settings registered, QuestManager initialized', 'background: #7c3aed; color: white; padding: 2px 6px; border-radius: 4px;', 'color: #10b981;');
  } catch (err) {
    console.error('%c PF2E Quest Tracker %c Init error:', 'background: #7c3aed; color: white; padding: 2px 6px; border-radius: 4px;', 'color: #ef4444;', err);
  }
});

// Add sidebar button when ready
const injectButton = () => {
  if (document.querySelector('#pf2e-quest-tracker-btn')) return;

  const menu = document.querySelector('#sidebar-tabs ol') || document.querySelector('#sidebar-tabs menu');
  if (!menu) {
    console.warn('PF2E Quest Tracker | Could not find sidebar menu');
    return;
  }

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
    
    if (!validateApiKey()) {
      ui.notifications.error('PF2E Quest Tracker: Invalid or missing API key');
      console.warn('PF2E Quest Tracker | Blocked - invalid API key');
      return;
    }
    
    const app = new QuestTrackerApp();
    app.render(true);
  });

  li.appendChild(btn);
  menu.appendChild(li);
  console.log('PF2E Quest Tracker | Button injected');
};

Hooks.once('ready', async () => {
  console.log('%c PF2E Quest Tracker %c Ready hook fired - injecting button', 'background: #7c3aed; color: white; padding: 2px 6px; border-radius: 4px;', 'color: #10b981;');
  try {
    await game.pf2eQuestTracker._load().catch(() => {});
    injectButton();
    Hooks.on('renderSidebar', injectButton);
    console.log('%c PF2E Quest Tracker %c Ready complete', 'background: #7c3aed; color: white; padding: 2px 6px; border-radius: 4px;', 'color: #10b981;');
  } catch (err) {
    console.error('%c PF2E Quest Tracker %c Ready error:', 'background: #7c3aed; color: white; padding: 2px 6px; border-radius: 4px;', 'color: #ef4444;', err);
  }
  console.groupEnd();
});

