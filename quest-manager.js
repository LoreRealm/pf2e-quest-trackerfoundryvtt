// Quest management system

export class QuestManager {
  constructor() {
    this.quests = new Map();
  }

  // Add a new quest
  async addQuest(questData) {
    const id = foundry.utils.randomID();
    const quest = {
      id: id,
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

  // Save quests to world settings
  async _save() {
    const questsData = Array.from(this.quests.entries()).map(([id, quest]) => ({
      id: id,
      data: quest,
    }));
    
    await game.settings.set('pf2e-quest-tracker', 'quests', questsData);
  }

  // Load quests from world settings
  async _load() {
    const storedQuests = await game.settings.get('pf2e-quest-tracker', 'quests') || [];
    this.quests.clear();
    
    for (const { id, data } of storedQuests) {
      this.quests.set(id, data);
    }
  }
}
