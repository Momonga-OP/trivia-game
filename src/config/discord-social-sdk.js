// Discord Social SDK Configuration
// This file contains the configuration for Discord Social SDK integration
// following Discord's guidelines and best practices

export const DISCORD_SOCIAL_SDK_CONFIG = {
  // Application credentials
  clientId: '1367687677092167770',
  redirectUri: window.location.origin + '/auth/discord/callback',
  
  // Social SDK features
  features: {
    accountLinking: true,
    provisionalAccounts: true,
    richPresence: true,
    gameInvites: true,
    voiceChat: true,
    crossPlatformMessaging: true
  },
  
  // Activity configuration
  activity: {
    name: 'Dofus Lore Trivia',
    type: 'PLAYING',
    joinable: true,
    spectatable: true,
    maxParticipants: 8,
    supportedPlatforms: ['web'],
    metadata: {
      gameType: 'trivia',
      category: 'educational',
      difficulty: 'mixed',
      language: 'en'
    }
  },
  
  // Rich Presence configuration
  richPresence: {
    largeImageKey: 'dofus_logo',
    largeImageText: 'Dofus Lore Trivia',
    smallImageKey: 'discord_social',
    smallImageText: 'Discord Social SDK',
    buttons: [
      {
        label: 'Play Trivia',
        url: window.location.origin
      }
    ]
  },
  
  // UI configuration following Discord design guidelines
  ui: {
    theme: 'dark',
    colors: {
      primary: '#5865f2',
      success: '#43b581',
      warning: '#faa61a',
      danger: '#f04747',
      background: '#36393f',
      surface: '#2f3136',
      text: '#dcddde',
      textMuted: '#72767d'
    },
    fonts: {
      primary: 'Whitney, Helvetica Neue, Helvetica, Arial, sans-serif',
      mono: 'Consolas, Liberation Mono, Menlo, Courier, monospace'
    }
  },
  
  // Rate limiting configuration
  rateLimits: {
    presenceUpdate: 5000, // 5 seconds between presence updates
    activityUpdate: 10000, // 10 seconds between activity updates
    inviteCreation: 60000 // 1 minute between invite creations
  },
  
  // Error handling configuration
  errorHandling: {
    maxRetries: 3,
    retryDelay: 1000, // 1 second
    fallbackToProvisional: true
  },
  
  // Development configuration
  development: {
    enableLogging: true,
    enableDebugMode: process.env.NODE_ENV === 'development',
    mockSocialFeatures: false
  }
};

// Discord Social SDK scopes
export const DISCORD_SCOPES = [
  'identify',
  'guilds',
  'activities.write',
  'rpc.voice.read',
  'rpc.voice.write',
  'rpc.activities.write'
];

// Discord Social SDK permissions
export const DISCORD_PERMISSIONS = {
  ACTIVITY_JOIN: 'activities.join',
  ACTIVITY_JOIN_REQUEST: 'activities.join_request',
  VOICE_READ: 'rpc.voice.read',
  VOICE_WRITE: 'rpc.voice.write',
  MESSAGING: 'rpc.messaging'
};

// Discord Social SDK event types
export const DISCORD_EVENTS = {
  READY: 'ready',
  ACTIVITY_JOIN: 'activity_join',
  ACTIVITY_JOIN_REQUEST: 'activity_join_request',
  ACTIVITY_SPECTATE: 'activity_spectate',
  VOICE_STATE_UPDATE: 'voice_state_update',
  VOICE_SETTINGS_UPDATE: 'voice_settings_update',
  MESSAGE_CREATE: 'message_create',
  MESSAGE_UPDATE: 'message_update',
  MESSAGE_DELETE: 'message_delete'
};

// Discord Social SDK status types
export const DISCORD_STATUS = {
  ONLINE: 'online',
  IDLE: 'idle',
  DND: 'dnd',
  OFFLINE: 'offline'
};

// Discord Social SDK activity types
export const DISCORD_ACTIVITY_TYPES = {
  PLAYING: 0,
  STREAMING: 1,
  LISTENING: 2,
  WATCHING: 3,
  CUSTOM: 4,
  COMPETING: 5
};

export default DISCORD_SOCIAL_SDK_CONFIG;

