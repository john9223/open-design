/**
 * Planner Agent
 * Determines the most suitable skills, templates, design systems, and craft plugins
 */

const RESOURCE_MAPPING = {
  'dashboard': {
    skills: ['analytics-dashboard', 'admin-panel'],
    templates: ['finance-dashboard', 'analytics-dashboard-template'],
    systems: ['corporate-finance-system', 'dashboard-system'],
    crafts: ['dashboard-ux-craft', 'accessibility-craft', 'data-visualization-craft'],
  },
  'web-prototype': {
    skills: ['web-prototype', 'saas-landing'],
    templates: ['landing-page-template', 'web-app-template'],
    systems: ['modern-ui-system', 'clean-ui-system'],
    crafts: ['accessibility-craft', 'mobile-ux-craft', 'conversion-optimization-craft'],
  },
  'ecommerce-store': {
    skills: ['ecommerce-store'],
    templates: ['ecommerce-template', 'product-page-template'],
    systems: ['ecommerce-ui-system'],
    crafts: ['conversion-optimization-craft', 'mobile-ux-craft', 'accessibility-craft'],
  },
  'mobile-app': {
    skills: ['mobile-app'],
    templates: ['mobile-app-template'],
    systems: ['mobile-ui-system'],
    crafts: ['mobile-ux-craft', 'accessibility-craft', 'responsive-design-craft'],
  },
  'admin-panel': {
    skills: ['admin-panel', 'analytics-dashboard'],
    templates: ['admin-dashboard-template'],
    systems: ['admin-ui-system'],
    crafts: ['dashboard-ux-craft', 'accessibility-craft', 'dark-mode-craft'],
  },
  'portfolio-site': {
    skills: ['portfolio-site', 'web-prototype'],
    templates: ['portfolio-template'],
    systems: ['portfolio-ui-system'],
    crafts: ['accessibility-craft', 'mobile-ux-craft', 'animation-craft'],
  },
  'investor-pitch': {
    skills: ['investor-pitch'],
    templates: ['investor-deck-template'],
    systems: ['corporate-finance-system'],
    crafts: ['presentation-craft', 'data-visualization-craft'],
  },
  'startup-deck': {
    skills: ['startup-deck'],
    templates: ['startup-deck-template'],
    systems: ['startup-ui-system'],
    crafts: ['presentation-craft', 'storytelling-craft'],
  },
  'hero-image': {
    skills: ['image-generation'],
    templates: ['hero-image-template'],
    systems: ['image-design-system'],
    crafts: ['visual-hierarchy-craft', 'branding-craft'],
  },
  'banner-design': {
    skills: ['image-generation'],
    templates: ['banner-template'],
    systems: ['marketing-design-system'],
    crafts: ['branding-craft', 'conversion-optimization-craft'],
  },
  'social-post': {
    skills: ['image-generation'],
    templates: ['social-post-template'],
    systems: ['social-media-system'],
    crafts: ['branding-craft', 'engagement-craft'],
  },
}

const DOMAIN_SYSTEMS = {
  finance: ['corporate-finance-system', 'investment-ui-system'],
  healthcare: ['healthcare-clean-ui', 'medical-ui-system'],
  ecommerce: ['ecommerce-ui-system', 'retail-ui-system'],
  saas: ['saas-ui-system', 'app-ui-system'],
  education: ['education-ui-system', 'learning-platform-system'],
  marketing: ['marketing-design-system', 'brand-system'],
  hr: ['hr-portal-system', 'employee-hub-system'],
  logistics: ['logistics-dashboard-system', 'supply-chain-system'],
  realestate: ['property-listing-system', 'realestate-ui-system'],
  media: ['content-management-system', 'editorial-system'],
}

const REQUIREMENT_CRAFTS = {
  'mobile-responsive': ['mobile-ux-craft', 'responsive-design-craft'],
  'data-visualization': ['data-visualization-craft', 'chart-craft'],
  'accessibility-compliance': ['accessibility-craft', 'wcag-craft'],
  'performance-optimized': ['performance-craft', 'optimization-craft'],
  'real-time-updates': ['real-time-craft', 'websocket-craft'],
  'dark-mode': ['dark-mode-craft', 'theme-craft'],
  'conversion-optimized': ['conversion-optimization-craft', 'engagement-craft'],
}

export const plannerAgent = {
  plan: async (intent) => {
    return new Promise((resolve) => {
      const artifactType = intent.artifact_type
      const domain = intent.domain

      // Get base resources for artifact type
      const baseResources = RESOURCE_MAPPING[artifactType] || RESOURCE_MAPPING['web-prototype']

      // Get domain-specific system
      const domainSystems = DOMAIN_SYSTEMS[domain] || []
      const selectedSystem = domainSystems[0] || baseResources.systems[0]

      // Combine crafts from requirements
      let crafts = [...baseResources.crafts]
      for (const requirement of intent.requirements) {
        const requirementCrafts = REQUIREMENT_CRAFTS[requirement] || []
        crafts = [...new Set([...crafts, ...requirementCrafts])]
      }

      // Limit crafts to top 5
      crafts = crafts.slice(0, 5)

      const plan = {
        skill: baseResources.skills[0],
        template: baseResources.templates[0],
        system: selectedSystem,
        crafts,
        selection_rationale: {
          artifact_type: `Artifact type "${artifactType}" requires skill "${baseResources.skills[0]}"`,
          domain: `Domain "${domain}" uses system "${selectedSystem}"`,
          requirements: `${intent.requirements.length} requirements mapped to ${crafts.length} craft plugins`,
        },
        planning_timestamp: new Date().toISOString(),
      }

      resolve(plan)
    })
  },
}
