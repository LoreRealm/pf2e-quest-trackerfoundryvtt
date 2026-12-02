// Quest Tracker Application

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

    return foundry.utils.mergeObject(data, {
      quests: game.pf2eQuestTracker.getAllQuests(),
      title: 'PF2E Quest Tracker',
    });
  }

  // Only the GM can write world settings, so only the GM can edit.
  _requireGM() {
    if (game.user.isGM) return true;
    ui.notifications.warn('Only the GM can change tracked quests.');
    return false;
  }

  activateListeners(html) {
    super.activateListeners(html);

    html.find('.add-quest').click(async (event) => {
      event.preventDefault();
      if (!this._requireGM()) return;

      await game.pf2eQuestTracker.addQuest({
        title: 'New Quest',
        description: '',
        status: 'active',
        completed: false,
      });
      this.render();
    });

    html.find('.quest-remove').click(async (event) => {
      event.preventDefault();
      if (!this._requireGM()) return;

      await game.pf2eQuestTracker.removeQuest(event.currentTarget.dataset.id);
      this.render();
    });

    html.find('.close').click((event) => {
      event.preventDefault();
      this.close();
    });
  }
}
