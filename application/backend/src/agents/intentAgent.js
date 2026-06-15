/**
 * Intent Agent
 * Analyzes user prompts to identify artifact type, domain, and requirements
 */

const ARTIFACT_TYPES = {
  PROTOTYPE: [
    'dashboard',
    'analytics-dashboard',
    'admin-panel',
    'web-prototype',
    'mobile-app',
    'saas-landing',
    'ecommerce-store',
    'portfolio-site',
    'blog-layout',
  ],
  PRESENTATION: [
    'investor-pitch',
    'startup-deck',
    'sales-deck',
    'product-launch-deck',
    'weekly-update',
  ],
  IMAGE: [
    'hero-image',
    'banner-design',
    'social-post',
    'social-carousel',
    'marketing-image',
    'poster-design',
  ],
  VIDEO: ['video-hyperframes', 'promo-video', 'social-video'],
  DESIGN_SYSTEM: [
    'design-md',
    'style-guide',
    'color-system',
    'typography-system',
    'component-system',
  ],
}

const DOMAIN_KEYWORDS = {
  finance: ['finance', 'banking', 'investment', 'crypto', 'trading', 'portfolio', 'dashboard'],
  healthcare: ['healthcare', 'medical', 'hospital', 'patient', 'doctor', 'clinic', 'health'],
  ecommerce: ['ecommerce', 'store', 'shopping', 'product', 'cart', 'checkout', 'sale'],
  saas: ['saas', 'software', 'app', 'platform', 'service', 'subscription', 'management'],
  education: ['education', 'learning', 'course', 'student', 'teacher', 'school', 'training'],
  marketing: ['marketing', 'campaign', 'promotion', 'brand', 'social', 'advertising'],
  hr: ['hr', 'human', 'resource', 'employee', 'payroll', 'recruitment', 'team'],
  logistics: ['logistics', 'shipping', 'delivery', 'warehouse', 'inventory', 'supply'],
  realestate: ['realestate', 'property', 'real estate', 'listing', 'agent', 'rental'],
  media: ['media', 'news', 'content', 'blog', 'publication', 'streaming'],
}

function detectArtifactType(prompt) {
  const lowerPrompt = prompt.toLowerCase()

  for (const [category, types] of Object.entries(ARTIFACT_TYPES)) {
    for (const type of types) {
      if (lowerPrompt.includes(type)) {
        return { category, type }
      }
    }
  }

  // Default detection based on keywords
  if (lowerPrompt.includes('design') || lowerPrompt.includes('ui') || lowerPrompt.includes('interface')) {
    return { category: 'PROTOTYPE', type: 'web-prototype' }
  }
  if (lowerPrompt.includes('presentation') || lowerPrompt.includes('deck') || lowerPrompt.includes('slide')) {
    return { category: 'PRESENTATION', type: 'product-launch-deck' }
  }
  if (lowerPrompt.includes('image') || lowerPrompt.includes('visual') || lowerPrompt.includes('graphic')) {
    return { category: 'IMAGE', type: 'marketing-image' }
  }

  return { category: 'PROTOTYPE', type: 'web-prototype' }
}

function detectDomain(prompt) {
  const lowerPrompt = prompt.toLowerCase()
  const domainScores = {}

  for (const [domain, keywords] of Object.entries(DOMAIN_KEYWORDS)) {
    domainScores[domain] = keywords.filter((kw) => lowerPrompt.includes(kw)).length
  }

  const topDomain = Object.entries(domainScores).reduce((a, b) => (a[1] > b[1] ? a : b))[0]
  return topDomain || 'general'
}

function extractRequirements(prompt) {
  const requirements = []

  // Functional requirements
  if (prompt.toLowerCase().includes('user') || prompt.toLowerCase().includes('customers')) {
    requirements.push('user-friendly-interface')
  }
  if (prompt.toLowerCase().includes('mobile') || prompt.toLowerCase().includes('responsive')) {
    requirements.push('mobile-responsive')
  }
  if (prompt.toLowerCase().includes('data') || prompt.toLowerCase().includes('chart')) {
    requirements.push('data-visualization')
  }
  if (prompt.toLowerCase().includes('analytics') || prompt.toLowerCase().includes('report')) {
    requirements.push('analytics-capability')
  }
  if (prompt.toLowerCase().includes('dark') || prompt.toLowerCase().includes('theme')) {
    requirements.push('theme-support')
  }
  if (prompt.toLowerCase().includes('accessibility') || prompt.toLowerCase().includes('wcag')) {
    requirements.push('accessibility-compliance')
  }
  if (prompt.toLowerCase().includes('performance') || prompt.toLowerCase().includes('fast')) {
    requirements.push('performance-optimized')
  }
  if (prompt.toLowerCase().includes('real-time')) {
    requirements.push('real-time-updates')
  }

  return requirements.length > 0 ? requirements : ['responsive-design', 'user-friendly-interface']
}

export const intentAgent = {
  analyze: async (prompt) => {
    return new Promise((resolve) => {
      const artifactInfo = detectArtifactType(prompt)
      const domain = detectDomain(prompt)
      const requirements = extractRequirements(prompt)

      const intent = {
        artifact_type: artifactInfo.type,
        artifact_category: artifactInfo.category,
        domain,
        business_context: prompt.substring(0, 200),
        target_audience: extractTargetAudience(prompt),
        requirements,
        confidence: 0.85,
        analysis_timestamp: new Date().toISOString(),
      }

      resolve(intent)
    })
  },
}

function extractTargetAudience(prompt) {
  const audiences = []
  const lowerPrompt = prompt.toLowerCase()

  if (lowerPrompt.includes('customer') || lowerPrompt.includes('user'))
    audiences.push('end-users')
  if (lowerPrompt.includes('investor') || lowerPrompt.includes('executive'))
    audiences.push('stakeholders')
  if (lowerPrompt.includes('team') || lowerPrompt.includes('internal'))
    audiences.push('internal-team')
  if (lowerPrompt.includes('public') || lowerPrompt.includes('everyone'))
    audiences.push('general-public')

  return audiences.length > 0 ? audiences : ['end-users']
}
