'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface TechItem {
  name: string;
  icon: string;
}

interface TechTab {
  label: string;
  items: TechItem[];
}

const d = (path: string) =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${path}.svg`;

const s = (slug: string, color = '4DD9E5') =>
  `https://cdn.simpleicons.org/${slug}/${color}`;

const serviceTechMap: Record<string, TechTab[]> = {
  'web-development': [
    {
      label: 'Frontend',
      items: [
        { name: 'HTML5', icon: d('html5/html5-original') },
        { name: 'CSS3', icon: d('css3/css3-original') },
        { name: 'JavaScript', icon: d('javascript/javascript-original') },
        { name: 'React', icon: d('react/react-original') },
        { name: 'Vue.js', icon: d('vuejs/vuejs-original') },
        { name: 'Svelte', icon: d('svelte/svelte-original') },
        { name: 'TypeScript', icon: d('typescript/typescript-original') },
        { name: 'Tailwind CSS', icon: d('tailwindcss/tailwindcss-original') },
        { name: 'Bootstrap', icon: d('bootstrap/bootstrap-original') },
        { name: 'Redux', icon: d('redux/redux-original') },
      ],
    },
    {
      label: 'Backend',
      items: [
        { name: 'Node.js', icon: d('nodejs/nodejs-original') },
        { name: 'PHP', icon: d('php/php-original') },
        { name: 'Java', icon: d('java/java-original') },
        { name: 'Python', icon: d('python/python-original') },
        { name: 'Rust', icon: d('rust/rust-original') },
        { name: 'Go', icon: d('go/go-original') },
      ],
    },
    {
      label: 'Database',
      items: [
        { name: 'PostgreSQL', icon: d('postgresql/postgresql-original') },
        { name: 'MongoDB', icon: d('mongodb/mongodb-original') },
        { name: 'MySQL', icon: d('mysql/mysql-original') },
        { name: 'Redis', icon: d('redis/redis-original') },
        { name: 'Firebase', icon: d('firebase/firebase-original') },
        { name: 'Supabase', icon: d('supabase/supabase-original') },
      ],
    },
    {
      label: 'Framework',
      items: [
        { name: 'Next.js', icon: d('nextjs/nextjs-original') },
        { name: 'ASP.NET', icon: d('dotnetcore/dotnetcore-original') },
        { name: 'Django', icon: d('django/django-plain') },
        { name: 'Laravel', icon: d('laravel/laravel-original') },
        { name: 'Express', icon: d('express/express-original') },
        { name: 'Angular', icon: d('angular/angular-original') },
        { name: 'FastAPI', icon: d('fastapi/fastapi-original') },
      ],
    },
  ],
  'mobile-app': [
    {
      label: 'Cross-Platform',
      items: [
        { name: 'React Native', icon: d('react/react-original') },
        { name: 'Flutter', icon: d('flutter/flutter-original') },
        { name: 'Dart', icon: d('dart/dart-original') },
        { name: 'Expo', icon: s('expo', 'ffffff') },
        { name: 'Ionic', icon: d('ionic/ionic-original') },
        { name: 'TypeScript', icon: d('typescript/typescript-original') },
      ],
    },
    {
      label: 'Native iOS & Android',
      items: [
        { name: 'Swift', icon: d('swift/swift-original') },
        { name: 'Kotlin', icon: d('kotlin/kotlin-original') },
        { name: 'Java', icon: d('java/java-original') },
        { name: 'Apple iOS', icon: d('apple/apple-original') },
        { name: 'Android', icon: d('android/android-original') },
      ],
    },
    {
      label: 'Backend & Sync',
      items: [
        { name: 'Firebase', icon: d('firebase/firebase-original') },
        { name: 'Supabase', icon: d('supabase/supabase-original') },
        { name: 'Node.js', icon: d('nodejs/nodejs-original') },
        { name: 'GraphQL', icon: d('graphql/graphql-plain') },
        { name: 'MongoDB', icon: d('mongodb/mongodb-original') },
      ],
    },
    {
      label: 'Build & Tools',
      items: [
        { name: 'Xcode', icon: d('xcode/xcode-original') },
        { name: 'Android Studio', icon: d('androidstudio/androidstudio-original') },
        { name: 'Redux', icon: d('redux/redux-original') },
        { name: 'Fastlane', icon: s('fastlane', '4DD9E5') },
        { name: 'Figma', icon: d('figma/figma-original') },
      ],
    },
  ],
  'custom-software': [
    {
      label: 'Core Stack',
      items: [
        { name: 'TypeScript', icon: d('typescript/typescript-original') },
        { name: 'Next.js', icon: d('nextjs/nextjs-original') },
        { name: 'React', icon: d('react/react-original') },
        { name: 'Electron', icon: d('electron/electron-original') },
        { name: 'GraphQL', icon: d('graphql/graphql-plain') },
      ],
    },
    {
      label: 'Backend',
      items: [
        { name: 'Node.js', icon: d('nodejs/nodejs-original') },
        { name: 'Python', icon: d('python/python-original') },
        { name: 'ASP.NET Core', icon: d('dotnetcore/dotnetcore-original') },
        { name: 'Java', icon: d('java/java-original') },
        { name: 'Go', icon: d('go/go-original') },
      ],
    },
    {
      label: 'Database',
      items: [
        { name: 'PostgreSQL', icon: d('postgresql/postgresql-original') },
        { name: 'MongoDB', icon: d('mongodb/mongodb-original') },
        { name: 'MySQL', icon: d('mysql/mysql-original') },
        { name: 'Redis', icon: d('redis/redis-original') },
        { name: 'SQLite', icon: d('sqlite/sqlite-original') },
      ],
    },
    {
      label: 'Cloud & DevOps',
      items: [
        { name: 'Docker', icon: d('docker/docker-original') },
        { name: 'Kubernetes', icon: d('kubernetes/kubernetes-original') },
        { name: 'AWS', icon: d('amazonwebservices/amazonwebservices-original-wordmark') },
        { name: 'Nginx', icon: d('nginx/nginx-original') },
        { name: 'GitHub Actions', icon: d('githubactions/githubactions-original') },
      ],
    },
  ],
  'ai-automation': [
    {
      label: 'AI & LLMs',
      items: [
        { name: 'OpenAI', icon: s('openai', 'ffffff') },
        { name: 'Python', icon: d('python/python-original') },
        { name: 'LangChain', icon: s('langchain', '4DD9E5') },
        { name: 'Hugging Face', icon: s('huggingface', 'FFB347') },
        { name: 'PyTorch', icon: d('pytorch/pytorch-original') },
        { name: 'TensorFlow', icon: d('tensorflow/tensorflow-original') },
      ],
    },
    {
      label: 'Automation',
      items: [
        { name: 'n8n', icon: s('n8n', 'FFB347') },
        { name: 'Make', icon: s('make', '4DD9E5') },
        { name: 'Zapier', icon: s('zapier', 'FF4F00') },
        { name: 'Playwright', icon: d('playwright/playwright-original') },
        { name: 'Selenium', icon: d('selenium/selenium-original') },
      ],
    },
    {
      label: 'APIs & Data',
      items: [
        { name: 'FastAPI', icon: d('fastapi/fastapi-original') },
        { name: 'Node.js', icon: d('nodejs/nodejs-original') },
        { name: 'PostgreSQL', icon: d('postgresql/postgresql-original') },
        { name: 'Redis', icon: d('redis/redis-original') },
        { name: 'MongoDB', icon: d('mongodb/mongodb-original') },
      ],
    },
    {
      label: 'Deployment',
      items: [
        { name: 'Docker', icon: d('docker/docker-original') },
        { name: 'AWS', icon: d('amazonwebservices/amazonwebservices-original-wordmark') },
        { name: 'Vercel', icon: s('vercel', 'ffffff') },
        { name: 'WhatsApp API', icon: s('whatsapp', '25D366') },
      ],
    },
  ],
  'ui-ux-design': [
    {
      label: 'UI/UX Tools',
      items: [
        { name: 'Figma', icon: d('figma/figma-original') },
        { name: 'Adobe XD', icon: d('xd/xd-original') },
        { name: 'Sketch', icon: d('sketch/sketch-original') },
        { name: 'Photoshop', icon: d('photoshop/photoshop-original') },
        { name: 'Illustrator', icon: d('illustrator/illustrator-original') },
      ],
    },
    {
      label: 'Prototyping & 3D',
      items: [
        { name: 'Framer', icon: s('framer', 'ffffff') },
        { name: 'After Effects', icon: d('aftereffects/aftereffects-original') },
        { name: 'Blender', icon: d('blender/blender-original') },
        { name: 'Canva', icon: d('canva/canva-original') },
      ],
    },
    {
      label: 'Design Systems',
      items: [
        { name: 'Storybook', icon: d('storybook/storybook-original') },
        { name: 'Tailwind CSS', icon: d('tailwindcss/tailwindcss-original') },
        { name: 'CSS3', icon: d('css3/css3-original') },
        { name: 'HTML5', icon: d('html5/html5-original') },
        { name: 'Notion', icon: d('notion/notion-original') },
      ],
    },
  ],
  'digital-marketing': [
    {
      label: 'SEO & Analytics',
      items: [
        { name: 'Google Analytics', icon: s('googleanalytics', 'FFB347') },
        { name: 'Search Console', icon: s('googlesearchconsole', '4DD9E5') },
        { name: 'SEMrush', icon: s('semrush', 'FF642D') },
        { name: 'Tag Manager', icon: s('googletagmanager', '4361EE') },
      ],
    },
    {
      label: 'Paid Ads',
      items: [
        { name: 'Google Ads', icon: s('googleads', '4285F4') },
        { name: 'Meta Ads', icon: s('meta', '0081FB') },
        { name: 'Instagram', icon: s('instagram', 'E4405F') },
        { name: 'YouTube Ads', icon: s('youtube', 'FF0000') },
      ],
    },
    {
      label: 'CRM & Email',
      items: [
        { name: 'Mailchimp', icon: s('mailchimp', 'FFE01B') },
        { name: 'HubSpot', icon: s('hubspot', 'FF7A59') },
        { name: 'WordPress', icon: d('wordpress/wordpress-plain') },
        { name: 'Shopify', icon: s('shopify', '95BF47') },
        { name: 'Canva', icon: d('canva/canva-original') },
      ],
    },
  ],
  'qa-testing': [
    {
      label: 'E2E Automation',
      items: [
        { name: 'Playwright', icon: d('playwright/playwright-original') },
        { name: 'Cypress', icon: d('cypressio/cypressio-original') },
        { name: 'Selenium', icon: d('selenium/selenium-original') },
        { name: 'Appium', icon: s('appium', '4DD9E5') },
      ],
    },
    {
      label: 'API & Unit Testing',
      items: [
        { name: 'Postman', icon: d('postman/postman-original') },
        { name: 'Jest', icon: d('jest/jest-plain') },
        { name: 'Vitest', icon: d('vitest/vitest-original') },
        { name: 'JMeter', icon: s('apachejmeter', 'D22128') },
      ],
    },
    {
      label: 'Devices & Browsers',
      items: [
        { name: 'BrowserStack', icon: s('browserstack', '4DD9E5') },
        { name: 'Chrome DevTools', icon: d('chrome/chrome-original') },
        { name: 'Android Studio', icon: d('androidstudio/androidstudio-original') },
        { name: 'Xcode', icon: d('xcode/xcode-original') },
      ],
    },
    {
      label: 'CI/CD & Tracking',
      items: [
        { name: 'GitHub Actions', icon: d('githubactions/githubactions-original') },
        { name: 'Jira', icon: d('jira/jira-original') },
        { name: 'Sentry', icon: d('sentry/sentry-original') },
        { name: 'Docker', icon: d('docker/docker-original') },
      ],
    },
  ],
};

export function TechStackTabs({ serviceId }: { serviceId: string }) {
  const tabs = serviceTechMap[serviceId] || serviceTechMap['web-development'];
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setActiveIndex(0);
  }, [serviceId]);

  const currentTab = tabs[activeIndex] || tabs[0];

  return (
    <section
      style={{
        padding: '88px 0 96px',
        background:
          'radial-gradient(circle at 50% 15%, rgba(67, 97, 238, 0.16) 0%, transparent 50%), #060b18',
      }}
    >
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '36px' }}>
          <h2
            style={{
              fontSize: 'clamp(28px, 4vw, 38px)',
              fontWeight: 900,
              color: '#ffffff',
              marginBottom: '12px',
              letterSpacing: '-0.8px',
            }}
          >
            Technologies We Work With
          </h2>
          <p
            style={{
              fontSize: '15px',
              color: 'rgba(255, 255, 255, 0.68)',
              maxWidth: '560px',
              margin: '0 auto 30px',
              lineHeight: 1.6,
            }}
          >
            We embrace emerging technologies that shake up industries by providing
            smarter, faster, and more efficient software solutions for a digital edge.
          </p>

          {/* Tabs */}
          <div className="tech-tabs-row">
            {tabs.map((tab, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={tab.label}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`tech-tab-btn ${isActive ? 'active' : ''}`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Divider */}
        <div
          style={{
            height: '1px',
            background: 'linear-gradient(90deg, transparent, #4DD9E5, #4361EE, transparent)',
            marginBottom: '40px',
            opacity: 0.7,
          }}
        />

        {/* Icons Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${serviceId}-${currentTab.label}`}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="tech-icons-grid"
          >
            {currentTab.items.map((item, idx) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25, delay: idx * 0.03 }}
                whileHover={{ y: -5, scale: 1.05 }}
                className="tech-icon-tile"
                title={item.name}
              >
                <img
                  src={item.icon}
                  alt={item.name}
                  width={40}
                  height={40}
                  style={{ objectFit: 'contain' }}
                />
                <span className="tech-icon-name">{item.name}</span>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      <style>{`
        .tech-tabs-row {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          flex-wrap: wrap;
        }
        .tech-tab-btn {
          padding: 11px 28px;
          border-radius: 8px;
          border: 1px solid rgba(77, 217, 229, 0.45);
          background: transparent;
          color: #ffffff;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          font-family: inherit;
          transition: background 0.25s ease, border-color 0.25s ease, transform 0.2s ease;
        }
        .tech-tab-btn:hover {
          border-color: #4DD9E5;
          background: rgba(67, 97, 238, 0.16);
        }
        .tech-tab-btn.active {
          background: linear-gradient(135deg, #4361EE 0%, #4DD9E5 100%);
          border-color: transparent;
          box-shadow: 0 8px 24px rgba(67, 97, 238, 0.35);
        }
        .tech-icons-grid {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 18px;
          max-width: 820px;
          margin: 0 auto;
        }
        .tech-icon-tile {
          width: 100px;
          height: 100px;
          border-radius: 12px;
          background: rgba(255, 255, 255, 0.06);
          border: 1px solid rgba(77, 217, 229, 0.16);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 10px;
          transition: border-color 0.25s ease, background-color 0.25s ease;
        }
        .tech-icon-tile:hover {
          border-color: #4DD9E5;
          background: rgba(67, 97, 238, 0.14);
        }
        .tech-icon-name {
          font-size: 11px;
          font-weight: 600;
          color: rgba(255, 255, 255, 0.8);
          text-align: center;
          line-height: 1.2;
        }
      `}</style>
    </section>
  );
}
