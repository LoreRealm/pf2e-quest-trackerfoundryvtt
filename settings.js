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
    
    game.settings.register('pf2e-quest-tracker', 'apiKey', {
      name: 'API Key',
      hint: 'Enter your API key for authentication',
      scope: 'world',
      config: true,
      type: String,
      default: '',
      placeholder: 'Enter API key'
    });
    
    game.settings.register('pf2e-quest-tracker', 'expectedApiKey', {
      name: 'Expected API Key',
      hint: 'The required API key to access this module',
      scope: 'world',
      config: true,
      type: String,
      default: '',
      placeholder: 'Enter required API key'
    });
  }
}
