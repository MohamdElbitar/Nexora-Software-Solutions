export type Language = 'en' | 'ar';

export const translations = {
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      services: 'Services',
      process: 'Process',
      solutions: 'Solutions',
      contact: 'Contact',
      startProject: 'Start a Project'
    },
    hero: {
      tagline: 'Business-driven solutions. Engineering-led execution.',
      headline: 'Software Built Around Your Business',
      supporting: 'Nexora designs and develops reliable digital products that simplify operations, solve real business challenges, and support sustainable growth.',
      primaryCTA: 'Start Your Project',
      secondaryCTA: 'Explore Our Services',
    },
    about: {
      title: 'About Nexora',
      headline: 'Connecting business needs with modern software engineering.',
      content1: 'Nexora Software Solutions is an Egyptian software company that helps startups, SMEs, and growing businesses transform their ideas and daily operations into reliable digital products.',
      content2: 'We do not only write code. We study the business problem, design the right solution, develop it, launch it, and continue improving it.',
      content3: 'We combine strong software engineering, practical business understanding, and long-term technical support to build solutions that are useful, scalable, secure, and easy to operate. We believe in building long-term partnerships instead of delivering isolated projects.',
      tagline: 'We understand. We build. You grow.'
    },
    services: {
      title: 'Our Services',
      subtitle: 'Comprehensive solutions tailored to your actual workflow and business requirements.',
      list: [
        {
          id: 'custom-software',
          title: 'Custom Software Development',
          description: 'Design and development of tailored software systems built around the client\'s actual workflow and business requirements.',
        },
        {
          id: 'web-apps',
          title: 'Web Application Development',
          description: 'Fast, responsive, secure, and scalable web applications, portals, platforms, and dashboards.',
        },
        {
          id: 'bms',
          title: 'Business Management Systems',
          description: 'CRM, ERP modules, clinic management, booking systems, inventory, accounting, order management, HR, and internal workflow systems.',
        },
        {
          id: 'saas',
          title: 'SaaS Product Development',
          description: 'Transforming business ideas into subscription-based software products, from planning and MVP development to launch and scaling.',
        },
        {
          id: 'api',
          title: 'API & System Integration',
          description: 'Secure REST APIs, payment integrations, third-party services, WhatsApp and communication integrations, and connecting existing systems.',
        },
        {
          id: 'automation',
          title: 'Process Automation',
          description: 'Automating repetitive tasks, approvals, notifications, reports, and business workflows to save time and reduce human error.',
        },
        {
          id: 'modernization',
          title: 'Software Modernization',
          description: 'Improving existing systems, fixing performance problems, restructuring legacy code, strengthening security, and adding new features.',
        },
        {
          id: 'consultation',
          title: 'Consultation & Support',
          description: 'Technical planning, architecture decisions, code reviews, troubleshooting, maintenance, and continuous product development.',
        }
      ]
    },
    solutions: {
      title: 'Solutions by Business Need',
      subtitle: 'From Idea to Scalable Software',
      list: [
        'Launch a New Digital Product',
        'Digitize Business Operations',
        'Replace Manual Workflows',
        'Integrate Existing Systems',
        'Improve or Rebuild Existing Software',
        'Scale a Growing Platform'
      ]
    },
    whyUs: {
      title: 'Why Nexora',
      subtitle: 'The engineering partner you can rely on.',
      list: [
        'Business-first thinking',
        'Custom solutions, not one-size-fits-all templates',
        'Clean and scalable architecture',
        'Transparent communication',
        'Security and performance by design',
        'Long-term technical partnership'
      ]
    },
    process: {
      title: 'Our Process',
      subtitle: 'A structured approach to ensure reliable delivery and continuous growth.',
      steps: [
        {
          title: 'Discover',
          description: 'We understand the business, users, challenges, requirements, and desired results.'
        },
        {
          title: 'Plan',
          description: 'We define the scope, user experience, technical architecture, timeline, and development roadmap.'
        },
        {
          title: 'Build',
          description: 'We develop the solution using clean, secure, maintainable, and scalable engineering practices.'
        },
        {
          title: 'Launch',
          description: 'We test, deploy, configure, and prepare the product for real users.'
        },
        {
          title: 'Improve',
          description: 'We monitor results, provide support, and continuously improve the product as the business grows.'
        }
      ]
    },
    capabilities: {
      title: 'Featured Capabilities',
      tags: [
        'SaaS Platforms', 'CRM Systems', 'ERP Modules', 'Dashboards',
        'E-commerce Solutions', 'Booking Systems', 'Clinic Management',
        'Accounting Systems', 'REST APIs', 'Third-party Integrations',
        'Workflow Automation', 'Cloud Deployment'
      ]
    },
    cta: {
      title: 'Have an Idea or a Business Challenge?',
      text: 'Tell us what you want to build or improve. Nexora will help you define the right solution and turn it into dependable software.',
      button: 'Let\'s Build It'
    },
    contact: {
      title: 'Contact Us',
      subtitle: 'Get in touch to discuss your project requirements.',
      form: {
        name: 'Full Name',
        company: 'Company Name',
        email: 'Business Email',
        phone: 'Phone Number',
        service: 'Service Needed',
        budget: 'Estimated Budget',
        description: 'Project Description',
        preferredContact: 'Preferred Contact Method',
        submit: 'Submit Inquiry',
        success: 'Thank you! Your inquiry has been sent. We will get back to you shortly.',
        selectService: 'Select a Service...',
        selectBudget: 'Select Estimated Budget...',
        selectContact: 'Select Contact Method...'
      }
    },
    footer: {
      description: 'Nexora helps startups, SMEs, and growing businesses transform their ideas into reliable digital products.',
      quickLinks: 'Quick Links',
      services: 'Services',
      contact: 'Contact',
      rights: 'All rights reserved.',
      privacy: 'Privacy Policy',
      terms: 'Terms of Service'
    }
  },
  ar: {
    nav: {
      home: 'الرئيسية',
      about: 'من نحن',
      services: 'خدماتنا',
      process: 'منهجيتنا',
      solutions: 'الحلول',
      contact: 'اتصل بنا',
      startProject: 'ابدأ مشروعك'
    },
    hero: {
      tagline: 'حلول مبنية على احتياجات العمل. تنفيذ تقني دقيق.',
      headline: 'برمجيات مصممة حول احتياجات أعمالك',
      supporting: 'تُصمم Nexora حلولًا رقمية موثوقة تساعد الشركات على تبسيط عملياتها، وحل تحدياتها الفعلية، وتحقيق نمو مستدام.',
      primaryCTA: 'ابدأ مشروعك',
      secondaryCTA: 'اكتشف خدماتنا',
    },
    about: {
      title: 'عن Nexora',
      headline: 'نربط احتياجات الأعمال بهندسة البرمجيات الحديثة.',
      content1: 'شركة Nexora Software Solutions هي شركة برمجيات مصرية تساعد الشركات الناشئة والمتوسطة والنامية على تحويل أفكارها وعملياتها اليومية إلى منتجات رقمية موثوقة.',
      content2: 'نحن لا نكتب الكود فقط. نحن ندرس مشكلة العمل، ونصمم الحل المناسب، ونطوره، ونطلقه، ونستمر في تحسينه.',
      content3: 'نجمع بين هندسة البرمجيات القوية والفهم العملي للأعمال والدعم الفني طويل المدى لبناء حلول مفيدة وقابلة للتطوير وآمنة وسهلة التشغيل. نؤمن ببناء شراكات طويلة الأمد بدلاً من مجرد تسليم مشاريع منعزلة.',
      tagline: 'نفهم. نبني. لتنمو أنت.'
    },
    services: {
      title: 'خدماتنا',
      subtitle: 'حلول شاملة مصممة لتناسب سير عملك الفعلي ومتطلبات عملك.',
      list: [
        {
          id: 'custom-software',
          title: 'تطوير البرمجيات المخصصة',
          description: 'تصميم وتطوير أنظمة برمجية مصممة خصيصًا حول سير العمل الفعلي ومتطلبات الأعمال للعميل.'
        },
        {
          id: 'web-apps',
          title: 'تطوير تطبيقات الويب',
          description: 'تطبيقات ويب وبوابات ومنصات ولوحات تحكم سريعة ومتجاوبة وآمنة وقابلة للتطوير.'
        },
        {
          id: 'bms',
          title: 'أنظمة إدارة الأعمال',
          description: 'وحدات إدارة علاقات العملاء (CRM)، وتخطيط موارد المؤسسات (ERP)، وإدارة العيادات، وأنظمة الحجز، والمخزون، والمحاسبة، وإدارة الطلبات، والموارد البشرية، وأنظمة سير العمل الداخلي.'
        },
        {
          id: 'saas',
          title: 'تطوير منتجات SaaS',
          description: 'تحويل أفكار الأعمال إلى منتجات برمجية قائمة على الاشتراك، من التخطيط وتطوير النموذج الأولي (MVP) إلى الإطلاق والتوسع.'
        },
        {
          id: 'api',
          title: 'تطوير API وتكامل الأنظمة',
          description: 'واجهات برمجة تطبيقات (REST APIs) آمنة، وتكامل بوابات الدفع، وخدمات الطرف الثالث، وتكامل الواتساب والاتصالات، وربط الأنظمة الحالية.'
        },
        {
          id: 'automation',
          title: 'أتمتة العمليات',
          description: 'أتمتة المهام المتكررة والموافقات والإشعارات والتقارير وسير عمل الأعمال لتوفير الوقت وتقليل الأخطاء البشرية.'
        },
        {
          id: 'modernization',
          title: 'تحديث وتحسين البرمجيات',
          description: 'تحسين الأنظمة الحالية، وإصلاح مشاكل الأداء، وإعادة هيكلة الكود القديم، وتعزيز الأمان، وإضافة ميزات جديدة.'
        },
        {
          id: 'consultation',
          title: 'الاستشارات والدعم الفني',
          description: 'التخطيط الفني، وقرارات البنية التحتية، ومراجعات الكود، واستكشاف الأخطاء وإصلاحها، والصيانة، والتطوير المستمر للمنتج.'
        }
      ]
    },
    solutions: {
      title: 'حلول حسب احتياج العمل',
      subtitle: 'من الفكرة إلى برمجيات قابلة للتوسع',
      list: [
        'إطلاق منتج رقمي جديد',
        'رقمنة عمليات الأعمال',
        'استبدال سير العمل اليدوي',
        'تكامل الأنظمة الحالية',
        'تحسين أو إعادة بناء البرمجيات الحالية',
        'توسيع منصة متنامية'
      ]
    },
    whyUs: {
      title: 'لماذا Nexora',
      subtitle: 'الشريك التقني الذي يمكنك الاعتماد عليه.',
      list: [
        'التفكير في الأعمال أولاً',
        'حلول مخصصة، وليست قوالب جاهزة',
        'بنية برمجية نظيفة وقابلة للتوسع',
        'تواصل شفاف وواضح',
        'الأمان والأداء كجزء أساسي من التصميم',
        'شراكة تقنية طويلة الأمد'
      ]
    },
    process: {
      title: 'منهجيتنا',
      subtitle: 'نهج منظم لضمان التسليم الموثوق والنمو المستمر.',
      steps: [
        {
          title: 'الاكتشاف',
          description: 'نفهم العمل والمستخدمين والتحديات والمتطلبات والنتائج المرجوة.'
        },
        {
          title: 'التخطيط',
          description: 'نحدد النطاق وتجربة المستخدم والبنية التقنية والجدول الزمني وخارطة طريق التطوير.'
        },
        {
          title: 'البناء',
          description: 'نطور الحل باستخدام ممارسات هندسية نظيفة وآمنة وقابلة للصيانة والتوسع.'
        },
        {
          title: 'الإطلاق',
          description: 'نختبر وننشر ونقوم بإعداد المنتج للمستخدمين الفعليين.'
        },
        {
          title: 'التحسين',
          description: 'نراقب النتائج ونقدم الدعم ونستمر في تحسين المنتج مع نمو أعمالك.'
        }
      ]
    },
    capabilities: {
      title: 'قدراتنا البارزة',
      tags: [
        'منصات SaaS', 'أنظمة CRM', 'وحدات ERP', 'لوحات تحكم (Dashboards)',
        'حلول التجارة الإلكترونية', 'أنظمة الحجز', 'إدارة العيادات',
        'الأنظمة المحاسبية', 'واجهات REST APIs', 'تكاملات الطرف الثالث',
        'أتمتة سير العمل', 'النشر السحابي (Cloud)'
      ]
    },
    cta: {
      title: 'هل لديك فكرة أو تحدي في عملك؟',
      text: 'أخبرنا بما تريد بناءه أو تحسينه. ستساعدك Nexora في تحديد الحل المناسب وتحويله إلى برمجيات موثوقة.',
      button: 'لنبدأ البناء'
    },
    contact: {
      title: 'اتصل بنا',
      subtitle: 'تواصل معنا لمناقشة متطلبات مشروعك.',
      form: {
        name: 'الاسم الكامل',
        company: 'اسم الشركة',
        email: 'البريد الإلكتروني للعمل',
        phone: 'رقم الهاتف',
        service: 'الخدمة المطلوبة',
        budget: 'الميزانية التقديرية',
        description: 'وصف المشروع',
        preferredContact: 'وسيلة الاتصال المفضلة',
        submit: 'إرسال الاستفسار',
        success: 'شكراً لك! تم استلام رسالتك وسنتواصل معك قريباً.',
        selectService: 'اختر الخدمة...',
        selectBudget: 'اختر الميزانية التقديرية...',
        selectContact: 'اختر وسيلة الاتصال...'
      }
    },
    footer: {
      description: 'تساعد Nexora الشركات الناشئة والمتوسطة والنامية على تحويل أفكارها إلى منتجات رقمية موثوقة.',
      quickLinks: 'روابط سريعة',
      services: 'خدماتنا',
      contact: 'اتصل بنا',
      rights: 'جميع الحقوق محفوظة.',
      privacy: 'سياسة الخصوصية',
      terms: 'شروط الخدمة'
    }
  }
};
