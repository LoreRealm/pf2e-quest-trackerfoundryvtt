// Quest Tracker Application
import { Application } from 'foundry';

const { mergeObject } = foundry.utils;

export class QuestTrackerApp extends Application {
  static get defaultOptions() {
    return foundry.utils.mergeObject(super.defaultOptions, {
      id: 'pf2e-quest-tracker',
      title: 'PF2E Quest Tracker',
      template: 'modules/pf2e-quest-tracker/templates/quest-tracker.html',
      classes: ['pf2e-quest-tracker'],
      width: 400,
      height: 500,
      minimizable: true,
      resizable: true,
    });
  }

  getData(options = {}) {
    const data = super.getData(options);
    
    // Get all quests from the manager
    const quests = Array.from(game.pf2eQuestTracker.quests.values());
    
    return foundry.utils.mergeObject(data, {
      quests: quests,
      title: 'PF2E Quest Tracker',
    });
  }

  activateListeners(html) {
    super.activateListeners(html);

    // Example: Add new quest button
    html.find('.add-quest').click(async (event) => {
      event.preventDefault();
      
      const quest = await game.pf2eQuestTracker.addQuest({
        title: 'New Quest',
        description: '',
        status: 'active',
        completed: false,
      });
      
      this.render(true);
    });

    // Example: Remove quest button
    html.find('.quest-remove').click(async (event) => {
      event.preventDefault();
      const id = event.currentTarget.dataset.id;
      await game.pf2eQuestTracker.removeQuest(id);
      this.render(true);
    });
  }

  async _updateObject(event, formData) {
    // Handle form submission for updates
    return super._updateObject(event, formData);
  }
}
