// PF2E Quest Tracker Module

import { QuestTrackerSettings } from './settings.js';
import { QuestManager } from './quest-manager.js';
import { QuestTrackerApp } from './quest-app.js';

const MODULE_ID = 'pf2e-quest-tracker';
const BUTTON_ID = 'pf2e-quest-tracker-btn';
const TAG = 'PF2E Quest Tracker |';

let app = null;

function openTracker() {
  // Reuse a single window; the V1 Application id is fixed, so a second
  // instance would collide with the first.
  app ??= new QuestTrackerApp();
  app.render(true);
}

// Add the sidebar button. Safe to call repeatedly (sidebar re-renders).
function injectButton() {
  if (document.querySelector(`#${BUTTON_ID}`)) return;

  const menu = document.querySelector('#sidebar-tabs menu') || document.querySelector('#sidebar-tabs ol');
  if (!menu) {
    console.warn(`${TAG} Could not find sidebar menu`);
    return;
  }

  const li = document.createElement('li');
  const btn = document.createElement('button');
  btn.id = BUTTON_ID;
  btn.type = 'button';
  btn.className = 'ui-control plain icon fa-solid fa-scroll';
  btn.setAttribute('data-tooltip', 'Quest Tracker');
  btn.setAttribute('data-tooltip-direction', 'LEFT');
  btn.setAttribute('aria-label', 'Quest Tracker');
  btn.addEventListener('click', (event) => {
    event.preventDefault();
    event.stopPropagation();
    openTracker();
  });

  li.appendChild(btn);
  menu.appendChild(li);
  console.log(`${TAG} Button injected`);
}

Hooks.once('init', () => {
  try {
    QuestTrackerSettings.register();
    game.pf2eQuestTracker = new QuestManager();
    console.log(`${TAG} Initialized`);
  } catch (err) {
    console.error(`${TAG} Init error:`, err);
  }
});

Hooks.once('ready', () => {
  try {
    game.pf2eQuestTracker._load();
    injectButton();
    Hooks.on('renderSidebar', injectButton);
    console.log(`${TAG} Ready`);
  } catch (err) {
    console.error(`${TAG} Ready error:`, err);
  }
});

// Keep every connected client in sync when the GM changes the quest list.
Hooks.on('updateSetting', (setting) => {
  if (setting.key !== `${MODULE_ID}.quests`) return;
  game.pf2eQuestTracker?._load();
  if (app?.rendered) app.render();
});
