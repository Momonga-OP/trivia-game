# Discord Social SDK Integration

This trivia game has been updated to comply with Discord's Social SDK guidelines and design requirements. The integration provides enhanced social features while maintaining Discord's UI consistency.

## Features Implemented

### Core Social SDK Features

1. **Account Linking**
   - Discord account authentication
   - User profile integration
   - Seamless login experience

2. **Provisional Accounts**
   - Support for users without Discord accounts
   - Temporary user profiles
   - Access to social features without Discord login

3. **Rich Presence**
   - Real-time activity display
   - Game state sharing
   - Custom activity metadata

4. **Game Invites**
   - Deep-linked invitations
   - Cross-platform compatibility
   - Social features integration

5. **Voice Chat**
   - Discord voice channel integration
   - Speaking indicators
   - Voice participant management

6. **Cross-Platform Messaging**
   - In-game communication
   - Discord channel linking
   - Message synchronization

### UI Compliance

The game follows Discord's design guidelines with:

- **Color Palette**: Discord's official color scheme
- **Typography**: Whitney font family
- **Components**: Discord-style buttons, cards, and modals
- **Accessibility**: ARIA labels and keyboard navigation
- **Responsive Design**: Mobile and desktop optimization

## Configuration

### Discord Application Setup

1. Create a Discord application in the [Developer Portal](https://discord.com/developers/applications)
2. Enable the Social SDK features
3. Configure OAuth2 redirect URIs
4. Set up Rich Presence assets

### Environment Variables

```env
DISCORD_CLIENT_ID=your_client_id_here
DISCORD_REDIRECT_URI=http://localhost:3000/auth/discord/callback
```

### SDK Configuration

The Discord Social SDK is configured in `src/config/discord-social-sdk.js`:

```javascript
export const DISCORD_SOCIAL_SDK_CONFIG = {
  clientId: 'your_client_id',
  features: {
    accountLinking: true,
    provisionalAccounts: true,
    richPresence: true,
    gameInvites: true,
    voiceChat: true,
    crossPlatformMessaging: true
  }
  // ... more configuration
};
```

## Usage

### Initialization

The Discord Social SDK is automatically initialized when the game runs in a Discord environment:

```javascript
// Automatic initialization in main.jsx
const success = await discordService.initializeActivitySDK();
```

### Social Features

Check available social features:

```javascript
const features = discordService.getSocialFeatures();
if (features.accountLinking) {
  // Account linking is available
}
```

### Rich Presence

Update Rich Presence status:

```javascript
richPresenceService.updatePresence({
  state: 'Playing Trivia',
  details: 'Question 5 of 20',
  largeImageKey: 'dofus_logo',
  largeImageText: 'Dofus Lore Trivia'
});
```

### Provisional Accounts

Create provisional accounts for non-Discord users:

```javascript
const provisionalUser = await discordService.createProvisionalAccount({
  username: 'Player123'
});
```

## Compliance Checker

The game includes a built-in compliance checker that monitors:

- Social SDK feature availability
- UI guideline adherence
- Accessibility compliance
- Performance optimization

Access it through the shield icon in the Discord UI.

## Design Guidelines

### Colors

- Primary: `#5865f2` (Discord Blue)
- Success: `#43b581` (Green)
- Warning: `#faa61a` (Orange)
- Danger: `#f04747` (Red)
- Background: `#36393f` (Dark Gray)
- Text: `#dcddde` (Light Gray)

### Typography

- Primary Font: `Whitney, Helvetica Neue, Helvetica, Arial, sans-serif`
- Monospace: `Consolas, Liberation Mono, Menlo, Courier, monospace`

### Components

All UI components follow Discord's design patterns:

- Buttons with proper hover states
- Cards with consistent spacing
- Modals with backdrop blur
- Status indicators with color coding
- Lists with hover effects

## Testing

### Development Testing

1. Run the development server: `npm run dev`
2. Test in Discord by opening the app as an Activity
3. Use the compliance checker to verify features
4. Test provisional accounts in standalone mode

### Production Testing

1. Deploy to a web server
2. Configure Discord application with production URL
3. Test all social features
4. Verify Rich Presence updates
5. Test voice chat functionality

## Troubleshooting

### Common Issues

1. **SDK Not Loading**
   - Check if running in Discord environment
   - Verify client ID configuration
   - Check browser console for errors

2. **Rich Presence Not Updating**
   - Verify Discord application permissions
   - Check rate limiting
   - Ensure proper activity registration

3. **Voice Chat Issues**
   - Check microphone permissions
   - Verify voice channel access
   - Test in different browsers

### Debug Mode

Enable debug mode in development:

```javascript
const config = {
  development: {
    enableDebugMode: true,
    enableLogging: true
  }
};
```

## Rate Limits

The integration respects Discord's rate limits:

- Presence Updates: 5 seconds between updates
- Activity Updates: 10 seconds between updates
- Invite Creation: 1 minute between creations

## Security

- OAuth2 authentication with secure token handling
- Provisional account data stored locally
- No sensitive data transmitted
- HTTPS required for production

## Support

For Discord Social SDK specific issues:

1. Check the [Discord Developer Documentation](https://discord.com/developers/docs)
2. Review the [Social SDK Guidelines](https://discord.com/developers/docs/discord-social-sdk/design-guidelines)
3. Test with the built-in compliance checker
4. Check browser console for detailed error messages

## Changelog

### v1.0.0 - Discord Social SDK Integration
- Initial Social SDK implementation
- Account linking and provisional accounts
- Rich Presence integration
- Voice chat support
- Cross-platform messaging
- UI compliance with Discord guidelines
- Built-in compliance checker
- Performance optimizations

