'use client'

import { useState } from 'react'

export default function Home() {
  const [lang, setLang] = useState<'ar' | 'en'>('ar')

  const toggleLang = () => {
    setLang(lang === 'ar' ? 'en' : 'ar')
    document.documentElement.lang = lang === 'ar' ? 'en' : 'ar'
    document.documentElement.dir = lang === 'ar' ? 'ltr' : 'rtl'
  }

  const content = {
    ar: {
      title: 'أنماط القيادة الإدارية',
      subtitle: 'دليل شامل لأنماط القيادة في بيئة العمل',
      langButton: 'English',
      styles: [
        {
          icon: '👑',
          title: 'القيادة الأوتوقراطية',
          enTitle: 'Autocratic Leadership',
          description: 'نمط قيادي يتميز بالسيطرة الكاملة على اتخاذ القرارات من قبل القائد دون مشاركة الفريق.',
          features: [
            'اتخاذ القرارات بشكل فردي',
            'التحكم الكامل في العمليات',
            'توجيهات واضحة ومباشرة',
            'قليل من التفاعل مع الموظفين'
          ]
        },
        {
          icon: '🤝',
          title: 'القيادة الديمقراطية',
          enTitle: 'Democratic Leadership',
          description: 'نمط يشجع على المشاركة الجماعية في اتخاذ القرارات ويقدر آراء جميع أعضاء الفريق.',
          features: [
            'مشاركة الفريق في القرارات',
            'تعزيز روح التعاون',
            'تشجيع الإبداع والابتكار',
            'بناء الثقة المتبادلة'
          ]
        },
        {
          icon: '🎯',
          title: 'القيادة التحويلية',
          enTitle: 'Transformational Leadership',
          description: 'نمط يركز على إلهام وتحفيز الموظفين لتحقيق أهداف تتجاوز مصالحهم الشخصية.',
          features: [
            'إلهام الرؤية المستقبلية',
            'تطوير قدرات الفريق',
            'التحفيز الفكري والعاطفي',
            'قيادة التغيير الإيجابي'
          ]
        },
        {
          icon: '🌟',
          title: 'القيادة الخادمة',
          enTitle: 'Servant Leadership',
          description: 'نمط يضع احتياجات الموظفين في المقام الأول ويركز على خدمتهم ودعم نموهم.',
          features: [
            'خدمة الفريق وتمكينه',
            'التعاطف والاستماع الفعال',
            'بناء مجتمع عمل قوي',
            'تنمية الآخرين'
          ]
        },
        {
          icon: '🚀',
          title: 'القيادة التفويضية',
          enTitle: 'Laissez-faire Leadership',
          description: 'نمط يمنح الموظفين حرية كبيرة في اتخاذ القرارات والعمل بشكل مستقل.',
          features: [
            'استقلالية عالية للفريق',
            'تدخل محدود من القائد',
            'تعزيز المسؤولية الذاتية',
            'مناسب للفرق المتمرسة'
          ]
        },
        {
          icon: '⚡',
          title: 'القيادة الموقفية',
          enTitle: 'Situational Leadership',
          description: 'نمط مرن يتكيف مع الموقف ومستوى نضج الفريق لتحقيق أفضل النتائج.',
          features: [
            'التكيف مع الظروف المختلفة',
            'تقييم مستوى الفريق',
            'تنويع أساليب القيادة',
            'المرونة في اتخاذ القرار'
          ]
        }
      ],
      comparisonTitle: 'جدول مقارنة أنماط القيادة',
      tableHeaders: ['النمط', 'المميزات', 'العيوب', 'الأنسب لـ'],
      tableData: [
        ['الأوتوقراطية', 'سرعة القرارات، وضوح التوجيهات', 'قلة الإبداع، انخفاض المعنويات', 'الأزمات، القرارات العاجلة'],
        ['الديمقراطية', 'تحفيز الإبداع، رضا الموظفين', 'بطء اتخاذ القرارات', 'المشاريع الإبداعية، الفرق المتنوعة'],
        ['التحويلية', 'إلهام الفريق، التغيير الإيجابي', 'يتطلب وقت وجهد', 'فترات التغيير، التطوير التنظيمي'],
        ['الخادمة', 'ولاء عالي، بيئة إيجابية', 'قد يُستغل القائد', 'المنظمات غير الربحية، الثقافات التعاونية'],
        ['التفويضية', 'استقلالية، إبداع عالي', 'قلة التوجيه قد تؤدي للفوضى', 'الخبراء، البحث والتطوير'],
        ['الموقفية', 'مرونة، فعالية عالية', 'يتطلب مهارة وخبرة', 'جميع البيئات، القادة المتمرسين']
      ],
      footerText: 'القيادة الفعالة تتطلب فهم عميق لأنماط القيادة المختلفة والقدرة على تطبيق النمط المناسب في الوقت المناسب. القائد الناجح هو من يجمع بين المرونة والحكمة في اختيار أسلوب القيادة الذي يحقق أفضل النتائج لفريقه ومنظمته.'
    },
    en: {
      title: 'Management Leadership Styles',
      subtitle: 'Comprehensive Guide to Leadership Styles in the Workplace',
      langButton: 'العربية',
      styles: [
        {
          icon: '👑',
          title: 'Autocratic Leadership',
          enTitle: 'القيادة الأوتوقراطية',
          description: 'A leadership style characterized by complete control over decision-making by the leader without team participation.',
          features: [
            'Individual decision-making',
            'Complete control over processes',
            'Clear and direct instructions',
            'Limited interaction with employees'
          ]
        },
        {
          icon: '🤝',
          title: 'Democratic Leadership',
          enTitle: 'القيادة الديمقراطية',
          description: 'A style that encourages collective participation in decision-making and values all team members\' opinions.',
          features: [
            'Team participation in decisions',
            'Promoting collaborative spirit',
            'Encouraging creativity and innovation',
            'Building mutual trust'
          ]
        },
        {
          icon: '🎯',
          title: 'Transformational Leadership',
          enTitle: 'القيادة التحويلية',
          description: 'A style focused on inspiring and motivating employees to achieve goals beyond their personal interests.',
          features: [
            'Inspiring future vision',
            'Developing team capabilities',
            'Intellectual and emotional motivation',
            'Leading positive change'
          ]
        },
        {
          icon: '🌟',
          title: 'Servant Leadership',
          enTitle: 'القيادة الخادمة',
          description: 'A style that puts employees\' needs first and focuses on serving and supporting their growth.',
          features: [
            'Serving and empowering the team',
            'Empathy and active listening',
            'Building a strong work community',
            'Developing others'
          ]
        },
        {
          icon: '🚀',
          title: 'Laissez-faire Leadership',
          enTitle: 'القيادة التفويضية',
          description: 'A style that grants employees significant freedom in decision-making and working independently.',
          features: [
            'High team autonomy',
            'Limited leader intervention',
            'Promoting self-responsibility',
            'Suitable for experienced teams'
          ]
        },
        {
          icon: '⚡',
          title: 'Situational Leadership',
          enTitle: 'القيادة الموقفية',
          description: 'A flexible style that adapts to the situation and team maturity level to achieve the best results.',
          features: [
            'Adapting to different circumstances',
            'Assessing team level',
            'Varying leadership methods',
            'Flexibility in decision-making'
          ]
        }
      ],
      comparisonTitle: 'Leadership Styles Comparison Table',
      tableHeaders: ['Style', 'Advantages', 'Disadvantages', 'Best For'],
      tableData: [
        ['Autocratic', 'Fast decisions, clear directions', 'Less creativity, low morale', 'Crises, urgent decisions'],
        ['Democratic', 'Motivates creativity, employee satisfaction', 'Slow decision-making', 'Creative projects, diverse teams'],
        ['Transformational', 'Inspires team, positive change', 'Requires time and effort', 'Change periods, organizational development'],
        ['Servant', 'High loyalty, positive environment', 'Leader may be exploited', 'Non-profits, collaborative cultures'],
        ['Laissez-faire', 'Autonomy, high creativity', 'Lack of direction may lead to chaos', 'Experts, R&D'],
        ['Situational', 'Flexibility, high effectiveness', 'Requires skill and experience', 'All environments, experienced leaders']
      ],
      footerText: 'Effective leadership requires a deep understanding of different leadership styles and the ability to apply the appropriate style at the right time. A successful leader combines flexibility and wisdom in choosing the leadership approach that achieves the best results for their team and organization.'
    }
  }

  const currentContent = content[lang]

  return (
    <main className="container">
      <button className="lang-toggle" onClick={toggleLang}>
        {currentContent.langButton}
      </button>

      <header className="header">
        <h1>{currentContent.title}</h1>
        <p className="subtitle">{currentContent.subtitle}</p>
      </header>

      <div className="grid">
        {currentContent.styles.map((style, index) => (
          <div className="card" key={index}>
            <div className="card-icon">{style.icon}</div>
            <h2>{style.title}</h2>
            <p className="en-title">{style.enTitle}</p>
            <p>{style.description}</p>
            <ul>
              {style.features.map((feature, i) => (
                <li key={i}>{feature}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="comparison-table">
        <h2>{currentContent.comparisonTitle}</h2>
        <table>
          <thead>
            <tr>
              {currentContent.tableHeaders.map((header, i) => (
                <th key={i}>{header}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {currentContent.tableData.map((row, i) => (
              <tr key={i}>
                {row.map((cell, j) => (
                  <td key={j}>{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <footer className="footer">
        <p>{currentContent.footerText}</p>
      </footer>
    </main>
  )
}
