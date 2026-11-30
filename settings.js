// Settings registration

export class QuestTrackerSettings {
  static register() {
    game.settings.register('pf2e-quest-tracker', 'debugMode', {
      name: 'Debug Mode',
      hint: 'Enable debug logging for troubleshooting',
      scope: 'world',
      config: true,
      type: Boolean,
      default: false
    });
  }
}
