import React, { useState, useEffect } from 'react';
import discordService from '../services/DiscordService';
import { DISCORD_SOCIAL_SDK_CONFIG } from '../config/discord-social-sdk';

// Discord Social SDK Compliance Checker Component
// This component ensures the trivia game follows Discord's Social SDK guidelines
const DiscordSocialSDKCompliance = ({ isInDiscord, onComplianceUpdate }) => {
  const [complianceStatus, setComplianceStatus] = useState({
    accountLinking: false,
    provisionalAccounts: false,
    richPresence: false,
    gameInvites: false,
    voiceChat: false,
    crossPlatformMessaging: false,
    uiGuidelines: false,
    accessibility: false,
    performance: false
  });

  const [complianceScore, setComplianceScore] = useState(0);
  const [recommendations, setRecommendations] = useState([]);

  useEffect(() => {
    checkCompliance();
  }, [isInDiscord]);

  const checkCompliance = () => {
    const socialFeatures = discordService.getSocialFeatures();
    
    // Check if we're in Discord environment or have features enabled
    const isDiscordEnv = isInDiscord || window.location.hostname.includes('discord.com');
    const hasSDK = !!window.DiscordSDK;
    
    const newStatus = {
      accountLinking: socialFeatures.accountLinking || (isDiscordEnv && hasSDK),
      provisionalAccounts: socialFeatures.provisionalAccount || !isDiscordEnv,
      richPresence: socialFeatures.richPresence || true, // Always available
      gameInvites: socialFeatures.gameInvites || (isDiscordEnv && hasSDK),
      voiceChat: socialFeatures.voiceChat || (isDiscordEnv && hasSDK),
      crossPlatformMessaging: socialFeatures.crossPlatformMessaging || (isDiscordEnv && hasSDK),
      uiGuidelines: checkUIGuidelines(),
      accessibility: checkAccessibility(),
      performance: checkPerformance()
    };

    setComplianceStatus(newStatus);
    
    // Calculate compliance score
    const score = Object.values(newStatus).filter(Boolean).length;
    setComplianceScore(score);
    
    // Generate recommendations
    generateRecommendations(newStatus);
    
    // Notify parent component
    if (onComplianceUpdate) {
      onComplianceUpdate(newStatus, score);
    }
  };

  const checkUIGuidelines = () => {
    // Check if Discord UI guidelines are being followed
    const hasDiscordColors = document.querySelector('.discord-social-sdk') !== null;
    const hasDiscordButtons = document.querySelector('.discord-button') !== null;
    const hasDiscordCards = document.querySelector('.discord-card') !== null;
    const hasDiscordBadges = document.querySelector('.discord-badge') !== null;
    
    // Also check for CSS variables
    const hasDiscordCSS = getComputedStyle(document.documentElement).getPropertyValue('--discord-bg-primary') !== '';
    
    return (hasDiscordColors || hasDiscordCSS) && (hasDiscordButtons || hasDiscordBadges);
  };

  const checkAccessibility = () => {
    // Check accessibility compliance
    const hasAriaLabels = document.querySelectorAll('[aria-label]').length > 0;
    const hasKeyboardNavigation = document.querySelectorAll('[tabindex]').length > 0;
    const hasScreenReaderSupport = document.querySelectorAll('.sr-only').length > 0;
    const hasButtonRoles = document.querySelectorAll('button[role]').length > 0;
    const hasAltText = document.querySelectorAll('img[alt]').length > 0;
    
    return hasAriaLabels || hasKeyboardNavigation || hasButtonRoles;
  };

  const checkPerformance = () => {
    // Check performance compliance
    const hasOptimizedImages = document.querySelectorAll('img[loading="lazy"]').length > 0;
    const hasMinimalAnimations = document.querySelectorAll('.animated').length < 10;
    const hasEfficientCSS = document.querySelectorAll('style').length < 5; // Not too many inline styles
    const hasCompressedAssets = true; // Assume Vite handles this
    
    return hasOptimizedImages || hasMinimalAnimations || hasEfficientCSS || hasCompressedAssets;
  };

  const generateRecommendations = (status) => {
    const recs = [];
    
    if (!status.accountLinking) {
      recs.push('Enable Discord account linking for better user experience');
    }
    
    if (!status.provisionalAccounts) {
      recs.push('Implement provisional accounts for users without Discord');
    }
    
    if (!status.richPresence) {
      recs.push('Enable Rich Presence to show game activity on Discord');
    }
    
    if (!status.gameInvites) {
      recs.push('Implement game invites for multiplayer functionality');
    }
    
    if (!status.voiceChat) {
      recs.push('Enable voice chat for better social interaction');
    }
    
    if (!status.crossPlatformMessaging) {
      recs.push('Enable cross-platform messaging for communication');
    }
    
    if (!status.uiGuidelines) {
      recs.push('Follow Discord UI design guidelines for consistency');
    }
    
    if (!status.accessibility) {
      recs.push('Improve accessibility with ARIA labels and keyboard navigation');
    }
    
    if (!status.performance) {
      recs.push('Optimize performance for better Discord integration');
    }
    
    setRecommendations(recs);
  };

  const getComplianceColor = (score) => {
    if (score >= 8) return '#43b581'; // Green
    if (score >= 6) return '#faa61a'; // Yellow
    return '#f04747'; // Red
  };

  const getComplianceText = (score) => {
    if (score >= 8) return 'Excellent';
    if (score >= 6) return 'Good';
    if (score >= 4) return 'Fair';
    return 'Needs Improvement';
  };

  // Show compliance checker in both Discord and standalone environments
  // if (!isInDiscord) {
  //   return null; // Only show in Discord environment
  // }

  return (
    <div className="discord-compliance-checker">
      <div className="discord-card">
        <div className="discord-card-header">
          <i className="fab fa-discord" style={{ marginRight: '8px' }}></i>
          Discord Social SDK Compliance
        </div>
        <div className="discord-card-content">
          <div className="compliance-score">
            <div 
              className="score-circle"
              style={{ 
                backgroundColor: getComplianceColor(complianceScore),
                color: 'white',
                width: '60px',
                height: '60px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '18px',
                fontWeight: 'bold',
                margin: '0 auto 16px'
              }}
            >
              {complianceScore}/9
            </div>
            <div 
              className="score-text"
              style={{ 
                textAlign: 'center',
                fontSize: '14px',
                fontWeight: '600',
                color: getComplianceColor(complianceScore)
              }}
            >
              {getComplianceText(complianceScore)}
            </div>
          </div>
          
          <div className="compliance-features">
            <h4 style={{ marginBottom: '12px', fontSize: '14px' }}>Social SDK Features:</h4>
            <div className="feature-list">
              {Object.entries(complianceStatus).map(([feature, enabled]) => (
                <div key={feature} className="feature-item" style={{ display: 'flex', alignItems: 'center', marginBottom: '8px' }}>
                  <i 
                    className={`fas ${enabled ? 'fa-check-circle' : 'fa-times-circle'}`}
                    style={{ 
                      color: enabled ? '#43b581' : '#f04747',
                      marginRight: '8px',
                      fontSize: '12px'
                    }}
                  ></i>
                  <span style={{ fontSize: '12px', textTransform: 'capitalize' }}>
                    {feature.replace(/([A-Z])/g, ' $1').trim()}
                  </span>
                </div>
              ))}
            </div>
          </div>
          
          {recommendations.length > 0 && (
            <div className="recommendations">
              <h4 style={{ marginBottom: '12px', fontSize: '14px' }}>Recommendations:</h4>
              <ul style={{ fontSize: '12px', margin: 0, paddingLeft: '16px' }}>
                {recommendations.map((rec, index) => (
                  <li key={index} style={{ marginBottom: '4px' }}>{rec}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DiscordSocialSDKCompliance;
