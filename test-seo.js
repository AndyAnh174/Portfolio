// SEO Testing Script for Portfolio & Blog Platform
// Run with: node test-seo.js

const BASE_URL = 'http://localhost:3000'

// Helper function to fetch and analyze page
async function analyzePage(url) {
  try {
    const response = await fetch(url)
    const html = await response.text()
    
    // Extract meta tags
    const titleMatch = html.match(/<title[^>]*>([^<]+)<\/title>/i)
    const descriptionMatch = html.match(/<meta[^>]*name="description"[^>]*content="([^"]*)"[^>]*>/i)
    const keywordsMatch = html.match(/<meta[^>]*name="keywords"[^>]*content="([^"]*)"[^>]*>/i)
    const robotsMatch = html.match(/<meta[^>]*name="robots"[^>]*content="([^"]*)"[^>]*>/i)
    
    // Extract Open Graph tags
    const ogTitleMatch = html.match(/<meta[^>]*property="og:title"[^>]*content="([^"]*)"[^>]*>/i)
    const ogDescriptionMatch = html.match(/<meta[^>]*property="og:description"[^>]*content="([^"]*)"[^>]*>/i)
    const ogImageMatch = html.match(/<meta[^>]*property="og:image"[^>]*content="([^"]*)"[^>]*>/i)
    const ogUrlMatch = html.match(/<meta[^>]*property="og:url"[^>]*content="([^"]*)"[^>]*>/i)
    const ogTypeMatch = html.match(/<meta[^>]*property="og:type"[^>]*content="([^"]*)"[^>]*>/i)
    
    // Extract Twitter Card tags
    const twitterCardMatch = html.match(/<meta[^>]*name="twitter:card"[^>]*content="([^"]*)"[^>]*>/i)
    const twitterTitleMatch = html.match(/<meta[^>]*name="twitter:title"[^>]*content="([^"]*)"[^>]*>/i)
    const twitterDescriptionMatch = html.match(/<meta[^>]*name="twitter:description"[^>]*content="([^"]*)"[^>]*>/i)
    const twitterImageMatch = html.match(/<meta[^>]*name="twitter:image"[^>]*content="([^"]*)"[^>]*>/i)
    
    // Extract structured data
    const structuredDataMatches = html.match(/<script[^>]*type="application\/ld\+json"[^>]*>([^<]+)<\/script>/gi) || []
    
    // Extract canonical URL
    const canonicalMatch = html.match(/<link[^>]*rel="canonical"[^>]*href="([^"]*)"[^>]*>/i)
    
    // Check for breadcrumbs
    const hasBreadcrumbs = html.includes('Breadcrumb') || html.includes('breadcrumb')
    
    return {
      url,
      status: response.status,
      title: titleMatch ? titleMatch[1] : null,
      description: descriptionMatch ? descriptionMatch[1] : null,
      keywords: keywordsMatch ? keywordsMatch[1] : null,
      robots: robotsMatch ? robotsMatch[1] : null,
      openGraph: {
        title: ogTitleMatch ? ogTitleMatch[1] : null,
        description: ogDescriptionMatch ? ogDescriptionMatch[1] : null,
        image: ogImageMatch ? ogImageMatch[1] : null,
        url: ogUrlMatch ? ogUrlMatch[1] : null,
        type: ogTypeMatch ? ogTypeMatch[1] : null,
      },
      twitter: {
        card: twitterCardMatch ? twitterCardMatch[1] : null,
        title: twitterTitleMatch ? twitterTitleMatch[1] : null,
        description: twitterDescriptionMatch ? twitterDescriptionMatch[1] : null,
        image: twitterImageMatch ? twitterImageMatch[1] : null,
      },
      structuredData: structuredDataMatches.length,
      canonical: canonicalMatch ? canonicalMatch[1] : null,
      hasBreadcrumbs,
      contentLength: html.length,
    }
  } catch (error) {
    return {
      url,
      error: error.message,
    }
  }
}

// SEO scoring function
function scorePage(analysis) {
  let score = 0
  const issues = []
  const recommendations = []

  // Title tag (25 points)
  if (analysis.title) {
    if (analysis.title.length >= 30 && analysis.title.length <= 60) {
      score += 25
    } else if (analysis.title.length > 0) {
      score += 15
      if (analysis.title.length < 30) {
        issues.push('Title tag is too short (< 30 characters)')
        recommendations.push('Expand title to 30-60 characters for better SEO')
      }
      if (analysis.title.length > 60) {
        issues.push('Title tag is too long (> 60 characters)')
        recommendations.push('Shorten title to 30-60 characters to avoid truncation')
      }
    }
  } else {
    issues.push('Missing title tag')
    recommendations.push('Add a descriptive title tag (30-60 characters)')
  }

  // Meta description (20 points)
  if (analysis.description) {
    if (analysis.description.length >= 120 && analysis.description.length <= 160) {
      score += 20
    } else if (analysis.description.length > 0) {
      score += 10
      if (analysis.description.length < 120) {
        issues.push('Meta description is too short (< 120 characters)')
        recommendations.push('Expand meta description to 120-160 characters')
      }
      if (analysis.description.length > 160) {
        issues.push('Meta description is too long (> 160 characters)')
        recommendations.push('Shorten meta description to 120-160 characters')
      }
    }
  } else {
    issues.push('Missing meta description')
    recommendations.push('Add a compelling meta description (120-160 characters)')
  }

  // Open Graph tags (15 points)
  if (analysis.openGraph.title && analysis.openGraph.description && analysis.openGraph.image) {
    score += 15
  } else {
    score += 5
    issues.push('Incomplete Open Graph tags')
    recommendations.push('Add all required Open Graph tags (title, description, image, url)')
  }

  // Twitter Card tags (10 points)
  if (analysis.twitter.card && analysis.twitter.title && analysis.twitter.description) {
    score += 10
  } else {
    score += 3
    issues.push('Incomplete Twitter Card tags')
    recommendations.push('Add Twitter Card tags for better social sharing')
  }

  // Structured data (15 points)
  if (analysis.structuredData > 0) {
    score += 15
  } else {
    issues.push('No structured data found')
    recommendations.push('Add JSON-LD structured data for better search engine understanding')
  }

  // Canonical URL (5 points)
  if (analysis.canonical) {
    score += 5
  } else {
    issues.push('Missing canonical URL')
    recommendations.push('Add canonical URL to prevent duplicate content issues')
  }

  // Breadcrumbs (5 points)
  if (analysis.hasBreadcrumbs) {
    score += 5
  } else {
    issues.push('No breadcrumbs detected')
    recommendations.push('Add breadcrumb navigation for better user experience and SEO')
  }

  // Robots meta tag (5 points)
  if (analysis.robots) {
    score += 5
  } else {
    issues.push('Missing robots meta tag')
    recommendations.push('Add robots meta tag to control search engine crawling')
  }

  return {
    score,
    grade: score >= 90 ? 'A' : score >= 80 ? 'B' : score >= 70 ? 'C' : score >= 60 ? 'D' : 'F',
    issues,
    recommendations,
  }
}

// Test specific pages
async function testPages() {
  const pages = [
    '/',
    '/about',
    '/projects',
    '/blog',
    '/contact',
    '/api-docs',
  ]

  console.log('🔍 SEO Analysis Report')
  console.log('='.repeat(50))

  for (const page of pages) {
    const url = `${BASE_URL}${page}`
    console.log(`\n📄 Analyzing: ${url}`)
    
    const analysis = await analyzePage(url)
    
    if (analysis.error) {
      console.log(`❌ Error: ${analysis.error}`)
      continue
    }

    const seoScore = scorePage(analysis)
    
    console.log(`📊 SEO Score: ${seoScore.score}/100 (Grade: ${seoScore.grade})`)
    console.log(`📏 Content Length: ${analysis.contentLength} characters`)
    
    // Basic SEO info
    console.log('\n📋 Basic SEO:')
    console.log(`  Title: ${analysis.title || 'Missing'} (${analysis.title?.length || 0} chars)`)
    console.log(`  Description: ${analysis.description || 'Missing'} (${analysis.description?.length || 0} chars)`)
    console.log(`  Keywords: ${analysis.keywords || 'Not set'}`)
    console.log(`  Robots: ${analysis.robots || 'Not set'}`)
    console.log(`  Canonical: ${analysis.canonical || 'Missing'}`)
    
    // Open Graph
    console.log('\n🌐 Open Graph:')
    console.log(`  Title: ${analysis.openGraph.title || 'Missing'}`)
    console.log(`  Description: ${analysis.openGraph.description || 'Missing'}`)
    console.log(`  Image: ${analysis.openGraph.image || 'Missing'}`)
    console.log(`  Type: ${analysis.openGraph.type || 'Missing'}`)
    
    // Twitter Cards
    console.log('\n🐦 Twitter Cards:')
    console.log(`  Card: ${analysis.twitter.card || 'Missing'}`)
    console.log(`  Title: ${analysis.twitter.title || 'Missing'}`)
    console.log(`  Description: ${analysis.twitter.description || 'Missing'}`)
    console.log(`  Image: ${analysis.twitter.image || 'Missing'}`)
    
    // Structured Data
    console.log(`\n📊 Structured Data: ${analysis.structuredData} schema(s) found`)
    console.log(`🍞 Breadcrumbs: ${analysis.hasBreadcrumbs ? 'Present' : 'Missing'}`)
    
    // Issues and recommendations
    if (seoScore.issues.length > 0) {
      console.log('\n⚠️  Issues:')
      seoScore.issues.forEach(issue => console.log(`  • ${issue}`))
    }
    
    if (seoScore.recommendations.length > 0) {
      console.log('\n💡 Recommendations:')
      seoScore.recommendations.forEach(rec => console.log(`  • ${rec}`))
    }
  }
}

// Test sitemap and robots.txt
async function testSEOFiles() {
  console.log('\n🗂️  Testing SEO Files')
  console.log('='.repeat(30))

  // Test sitemap.xml
  try {
    const sitemapResponse = await fetch(`${BASE_URL}/sitemap.xml`)
    console.log(`\n🗺️  Sitemap.xml: ${sitemapResponse.status === 200 ? '✅ Found' : '❌ Not found'}`)
    
    if (sitemapResponse.status === 200) {
      const sitemapContent = await sitemapResponse.text()
      const urlCount = (sitemapContent.match(/<url>/g) || []).length
      console.log(`   URLs in sitemap: ${urlCount}`)
      
      // Check if sitemap is valid XML
      if (sitemapContent.includes('<?xml') && sitemapContent.includes('<urlset')) {
        console.log('   Format: ✅ Valid XML')
      } else {
        console.log('   Format: ❌ Invalid XML')
      }
    }
  } catch (error) {
    console.log(`🗺️  Sitemap.xml: ❌ Error - ${error.message}`)
  }

  // Test robots.txt
  try {
    const robotsResponse = await fetch(`${BASE_URL}/robots.txt`)
    console.log(`\n🤖 Robots.txt: ${robotsResponse.status === 200 ? '✅ Found' : '❌ Not found'}`)
    
    if (robotsResponse.status === 200) {
      const robotsContent = await robotsResponse.text()
      console.log(`   Content length: ${robotsContent.length} characters`)
      
      if (robotsContent.includes('Sitemap:')) {
        console.log('   Sitemap reference: ✅ Present')
      } else {
        console.log('   Sitemap reference: ❌ Missing')
      }
      
      if (robotsContent.includes('User-agent:')) {
        console.log('   User-agent rules: ✅ Present')
      } else {
        console.log('   User-agent rules: ❌ Missing')
      }
    }
  } catch (error) {
    console.log(`🤖 Robots.txt: ❌ Error - ${error.message}`)
  }

  // Test manifest.json
  try {
    const manifestResponse = await fetch(`${BASE_URL}/manifest.json`)
    console.log(`\n📱 Manifest.json: ${manifestResponse.status === 200 ? '✅ Found' : '❌ Not found'}`)
    
    if (manifestResponse.status === 200) {
      const manifestContent = await manifestResponse.json()
      console.log(`   App name: ${manifestContent.name || 'Not set'}`)
      console.log(`   Icons: ${manifestContent.icons?.length || 0} defined`)
      console.log(`   Start URL: ${manifestContent.start_url || 'Not set'}`)
    }
  } catch (error) {
    console.log(`📱 Manifest.json: ❌ Error - ${error.message}`)
  }
}

// Performance check
async function testPerformance() {
  console.log('\n⚡ Performance Check')
  console.log('='.repeat(25))

  const startTime = Date.now()
  
  try {
    const response = await fetch(`${BASE_URL}/`)
    const endTime = Date.now()
    const loadTime = endTime - startTime
    
    console.log(`🏠 Homepage load time: ${loadTime}ms`)
    
    if (loadTime < 1000) {
      console.log('   Speed: ✅ Excellent (< 1s)')
    } else if (loadTime < 2000) {
      console.log('   Speed: ⚠️  Good (1-2s)')
    } else if (loadTime < 3000) {
      console.log('   Speed: ⚠️  Fair (2-3s)')
    } else {
      console.log('   Speed: ❌ Poor (> 3s)')
    }

    const contentLength = parseInt(response.headers.get('content-length') || '0')
    console.log(`📦 Content size: ${(contentLength / 1024).toFixed(2)} KB`)
    
  } catch (error) {
    console.log(`❌ Performance test failed: ${error.message}`)
  }
}

// Main test runner
async function runSEOTests() {
  console.log('🚀 Starting SEO Tests...')
  console.log(`🌐 Base URL: ${BASE_URL}`)
  console.log(`📅 Date: ${new Date().toISOString()}`)
  
  try {
    await testPages()
    await testSEOFiles()
    await testPerformance()
    
    console.log('\n✅ SEO tests completed!')
    console.log('\n📚 Additional recommendations:')
    console.log('  • Test with Google PageSpeed Insights')
    console.log('  • Validate structured data with Google Rich Results Test')
    console.log('  • Check mobile-friendliness with Google Mobile-Friendly Test')
    console.log('  • Monitor Core Web Vitals in Google Search Console')
    console.log('  • Submit sitemap to Google Search Console and Bing Webmaster Tools')
    
  } catch (error) {
    console.error('\n❌ SEO test failed:', error.message)
  }
}

// Run tests if this file is executed directly
if (require.main === module) {
  runSEOTests()
}

module.exports = {
  runSEOTests,
  analyzePage,
  scorePage,
}