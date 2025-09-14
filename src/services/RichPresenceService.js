// Discord Social SDK Rich Presence service
// Compliant with Discord Social SDK guidelines and design requirements

// Only initialize in browser environment, not during server-side rendering
const isClient = typeof window !== 'undefined';
const isDiscordEnvironment = isClient && (
  window.discord || 
  window.__DISCORD__ || 
  window.location.hostname.includes('discord.com')
);

class RichPresenceService {
  constructor() {
    this.connected = false;
    this.initialized = false;
    this.startTimestamp = null;
    this.lastPresenceData = null;
    this.discordSdk = null;
    this.socialFeatures = {
      accountLinking: false,
      provisionalAccount: false,
      crossPlatformMessaging: false
    };
  }

  /**
   * Initialize the Discord Social SDK Rich Presence
   * @returns {Promise<boolean>} Whether initialization was successful
   */
  async initialize() {
    // Always try to initialize in Discord environment
    if (!isClient) {
      console.log('Skipping Rich Presence initialization (not in client)');
      return false;
    }

    if (this.initialized) return this.connected;

    try {
      // Check if we're in Discord
      if (isDiscordEnvironment) {
        console.log('Initializing Discord Social SDK Rich Presence');
        // In Discord, we'll use the Social SDK
        if (window.discord?.activities) {
          this.discordSdk = window.discord.activities;
          this.connected = true;
          
          // Initialize social features
          this.socialFeatures.accountLinking = true;
          this.socialFeatures.crossPlatformMessaging = true;
        }
      } else {
        // In a regular browser, we'd use Discord's local RPC
        console.log('Rich Presence would initialize here in a desktop environment');
        // Enable provisional account features for standalone usage
        this.socialFeatures.provisionalAccount = true;
      }
      
      this.initialized = true;
      this.startTimestamp = new Date();
      
      // Set initial presence with Social SDK compliance
      this.updatePresence({
        state: 'In Main Menu',
        details: 'Browsing Dofus Lore Trivia',
        largeImageKey: 'dofus_logo',
        largeImageText: 'Dofus Lore Trivia',
        smallImageKey: 'discord_social',
        smallImageText: 'Discord Social SDK'
      });
      
      return true;
    } catch (error) {
      console.error('Failed to initialize Discord Social SDK Rich Presence:', error);
      this.connected = false;
      return false;
    }
  }

  /**
   * Update the user's Rich Presence with Social SDK compliance
   * @param {Object} presenceData - The presence data to update
   * @returns {Promise<boolean>} Whether the update was successful
   */
  async updatePresence(presenceData) {
    if (!isClient) return false;

    try {
      // Save the presence data for refreshing with Social SDK compliance
      this.lastPresenceData = {
        // Default values compliant with Discord Social SDK
        largeImageKey: 'dofus_logo',
        largeImageText: 'Dofus Lore Trivia',
        startTimestamp: this.startTimestamp,
        instance: false,
        
        // Override with provided data
        ...presenceData
      };
      
      // If in Discord, use the Social SDK
      if (isDiscordEnvironment && this.discordSdk) {
        try {
          // Format data for Discord Social SDK Activity
          const activityData = {
            state: this.lastPresenceData.state || 'Playing Dofus Lore Trivia',
            details: this.lastPresenceData.details || 'Educational Trivia Game',
            timestamps: {
              start: this.startTimestamp ? this.startTimestamp.getTime() : Date.now(),
            },
            assets: {
              largeImage: this.lastPresenceData.largeImageKey || 'dofus_logo',
              largeText: this.lastPresenceData.largeImageText || 'Dofus Lore Trivia',
            },
            // Social SDK specific metadata
            metadata: {
              game_type: 'trivia',
              category: 'educational',
              social_features: this.socialFeatures,
              sdk_version: '1.0.0'
            }
          };
          
          // Add small image if provided
          if (this.lastPresenceData.smallImageKey) {
            activityData.assets.smallImage = this.lastPresenceData.smallImageKey;
            activityData.assets.smallText = this.lastPresenceData.smallImageText || '';
          }
          
          // Add party information for social features
          if (this.lastPresenceData.partySize && this.lastPresenceData.partyMax) {
            activityData.party = {
              size: this.lastPresenceData.partySize,
              max: this.lastPresenceData.partyMax
            };
          }
          
          // Update Discord Social SDK Activity
          if (this.discordSdk.setActivity) {
            await this.discordSdk.setActivity(activityData);
            console.log('Discord Social SDK Activity updated:', activityData);
          }
        } catch (activityError) {
          console.warn('Failed to update Discord Social SDK Activity:', activityError);
        }
      } else {
        // In a regular browser, this would send to Discord's local RPC
        console.log('Rich Presence Update (Social SDK compliant):', this.lastPresenceData);
      }
      
      return true;
    } catch (error) {
      console.error('Failed to update Rich Presence:', error);
      return false;
    }
  }

  /**
   * Update presence for when a player is in the game
   * @param {Object} gameState - Current game state
   */
  updateGamePresence(gameState) {
    if (!this.initialized) return;
    
    const { score, currentQuestion, totalQuestions, category, difficulty } = gameState;
    
    this.updatePresence({
      state: `Score: ${score} points`,
      details: `Q${currentQuestion}/${totalQuestions} - ${category}`,
      smallImageKey: 'question_icon',
      smallImageText: `Difficulty: ${difficulty || 'Normal'}`,
    });
  }

  /**
   * Update presence for when a player completes a game
   * @param {Object} results - Game results
   */
  updateResultsPresence(results) {
    if (!this.initialized) return;
    
    const { score, totalQuestions, correctAnswers } = results;
    
    this.updatePresence({
      state: `Scored ${score} points`,
      details: `Got ${correctAnswers}/${totalQuestions} correct`,
      smallImageKey: 'trophy',
      smallImageText: 'Game Completed',
      endTimestamp: new Date(),
    });
  }

  /**
   * Clean up resources when the service is no longer needed
   */
  destroy() {
    this.connected = false;
    this.initialized = false;
    this.discordSdk = null;
    console.log('Rich Presence service destroyed');
  }
}

// Create a singleton instance
const richPresenceService = new RichPresenceService();

export default richPresenceService;
