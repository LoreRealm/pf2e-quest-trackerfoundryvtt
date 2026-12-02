// Quest management system

const MODULE_ID = 'pf2e-quest-tracker';

export class QuestManager {
  constructor() {
    this.quests = new Map();
  }

  // Add a new quest
  async addQuest(questData = {}) {
    const id = foundry.utils.randomID();
    const quest = {
      id,
      title: questData.title || 'New Quest',
      description: questData.description || '',
      status: questData.status || 'active', // active, completed, abandoned
      completed: questData.completed || false,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };

    this.quests.set(id, quest);
    await this._save();
    return quest;
  }

  // Get a specific quest
  getQuest(id) {
    return this.quests.get(id) || null;
  }

  // Update an existing quest
  async updateQuest(id, updates) {
    const quest = this.quests.get(id);
    if (!quest) return null;

    const updated = foundry.utils.mergeObject(quest, updates, { overwrite: true });
    updated.updatedAt = Date.now();
    this.quests.set(id, updated);
    await this._save();
    return updated;
  }

  // Remove a quest
  async removeQuest(id) {
    if (!this.quests.has(id)) return false;

    this.quests.delete(id);
    await this._save();
    return true;
  }

  // Get all quests (as array)
  getAllQuests() {
    return Array.from(this.quests.values());
  }

  // Save quests to world settings (GM only; Foundry rejects world writes from players)
  async _save() {
    await game.settings.set(MODULE_ID, 'quests', this.getAllQuests());
  }

  // Load quests from world settings
  _load() {
    const stored = game.settings.get(MODULE_ID, 'quests') || [];
    this.quests.clear();

    for (const quest of stored) {
      if (quest?.id) this.quests.set(quest.id, quest);
    }
  }
}
