// Quest management system

export class QuestManager {
  constructor() {
    this.quests = new Map();
  }

  static get quests() {
    return game.pf2eQuestTracker?.quests || null;
  }
}
