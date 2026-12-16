const ids = {
  top: 'top',
  main: 'main-content',
  hero: 'intro',
  about: 'about',
  work: 'work',
  experience: 'experience',
  skills: 'skills',
  contact: 'contact',
};

export const content = {
  ids,
  skip: 'Skip to content',
  brand: {
    name: 'Pan Somnang',
    initials: 'PS',
    backToTop: 'Pan Somnang, back to top',
  },
  nav: {
    label: 'Main navigation',
    menu: 'Menu',
    links: [
      { id: ids.about, label: 'About' },
      { id: ids.work, label: 'Work' },
      { id: ids.experience, label: 'Experience' },
      { id: ids.skills, label: 'Skills' },
      { id: ids.contact, label: 'Contact' },
    ],
  },
  hero: {
    title: 'Fashion modeling, social media and brand campaigns.',
    lead: 'I create social media campaigns, short-form video and brand content with international internship experience in Cambodia and Hong Kong.',
    workLink: 'See my work',
    contactLink: "Let's talk",
    facts: [
      { place: 'Hong Kong', detail: 'Communication internship' },
      { place: 'Cambodia', detail: 'Digital marketing internship' },
      { place: 'ASEAN', detail: 'Digital Program' },
    ],
    // Portfolio media lives in public/images. Leave src empty to show a placeholder.
    portrait: {
      src: '/images/pan-somnang-fashion-portrait.jpg',
      alt: 'Pan Somnang in a black blazer holding a handbag',
      label: 'Add portrait photo',
    },
  },
  about: {
    highlights: {
      title: 'Career Highlights',
      cards: [
        {
          title: 'BELTEI International University',
          detail: 'Fourth year, second semester, studying marketing.',
        },
        {
          title: 'Social media campaigns',
          detail: 'Developed and ran campaigns using strategies tailored to each platform and analytics to improve reach and engagement.',
        },
        {
          title: 'Content production',
          detail: 'Produced promotional videos and agricultural content tailored to each brand’s message and audience.',
        },
        {
          title: 'Global experience',
          detail: 'Built cross-cultural marketing skills during a one-month internship in Hong Kong and through the ASEAN Digital Program.',
        },
        {
          title: 'Best Marketing Performance',
          detail: 'Awarded in my class.',
        },
      ],
    },
  },
  work: {
    title: 'Social media work',
    videoTitle: 'Promotional videos',
    screenshotLabel: 'Add screenshot',
    screenshots: [
      {
        title: 'Facebook',
        badge: 'Meta ads',
        detail: 'I created posters, wrote campaign captions and managed Meta ads.',
        src: '/images/facebook-campaign.webp',
        alt: 'Facebook page screenshot with a yellow agricultural equipment promotion',
      },
      {
        title: 'TikTok',
        badge: 'Short clips',
        detail: 'I created short clips and ran TikTok ads, using product demos and seasonal offers to reach agricultural buyers.',
        src: '/images/agricultural-short-clip.webp',
        alt: 'Still from a vertical agricultural clip featuring a tractor',
      },
      {
        title: 'LinkedIn',
        badge: 'Copywriting',
        src: '/images/internship-event-post.webp',
        alt: 'Public LinkedIn post about a staff sports event in Hong Kong',
        detail: 'I wrote posts and communicated with internal and external clients.',
      },
      {
        title: 'Instagram Reels',
        badge: 'Reels',
        src: '/images/agricultural-content-example.webp',
        alt: 'Two people in green jackets in a still from the agricultural content section',
        detail: 'I published Reels. The still shown here comes from my agricultural content work.',
      },
    ],
    videos: [
      { title: 'PHKA back-to-school blush challenge', platform: 'TikTok', src: '/images/phka-blush-thumbnail.jpg', href: 'https://www.tiktok.com/@somnang_pan/video/7518601155857894674' },
      { title: 'Femiina product introduction', platform: 'TikTok', src: '/images/femiina-product-thumbnail.jpg', href: 'https://www.tiktok.com/@somnang_pan/video/7522451082363014418' },
      { title: 'Christina’s model vlog', platform: 'Google Drive', src: '/images/christina-model-vlog-thumbnail.jpg', href: 'https://drive.google.com/file/d/13v_g_TqkvcrzjIZ8XbCLWlY-uExg5VFC/view?usp=sharing' },
    ],
  },
  experience: {
    title: 'Experience',
    roles: [
      {
        title: 'Communication Intern',
        place: 'Hong Kong',
        duration: '1 month',
        photo: { src: '/images/hong-kong-internship.webp', alt: 'Somnang beside a presentation screen during the Hong Kong internship' },
        detail: 'I helped the communications team prepare a proposal for an internal staff event.',
        link: {
          label: 'Watch the internship video',
          href: 'https://drive.google.com/file/d/10QtVAl1CgUwAOIVdFMABJqevRMi7uQ2N/view?usp=sharing',
        },
      },
      {
        title: 'Digital Marketing Intern',
        place: 'Cambodia',
        detail: 'I supported digital campaigns, content production, and promotional events in Cambodia.',
        collapseOnMobile: true,
        bullets: [
          'Collected and reported competitor data to identify growth opportunities and refine sales strategies.',
          'Created trending, engaging content for social media platforms.',
          'Managed a Facebook page and Meta ads. Ran TikTok ads for young rural and urban buyers interested in farming and food products, using short videos, product demos and seasonal offers.',
          'Designed images and produced videos showcasing agricultural products and services, keeping the content aligned with the brand message and customer preferences.',
          'Supported stock control and inventory management and helped organise promotional events.',
        ],
        link: {
          label: 'Watch the John Deere 5055E tractor video',
          href: 'https://www.tiktok.com/@johndeerecambodia/video/7499789975664266503',
        },
      },
      {
        title: 'ASEAN Digital Program',
        place: 'Southeast Asia',
        detail: 'Worked with fellow ASEAN participants on sustainable environmental topics.',
        cards: [
          { title: 'Teamwork', detail: 'Strengthened teamwork and cross-cultural collaboration.' },
          { title: 'Social & environmental', detail: 'Addressed social issues, encouraged community engagement and promoted sustainable practices.' },
          { title: 'Awareness', detail: 'Raised awareness and supported volunteer initiatives.' },
        ],
      },
    ],
  },
  skills: {
    title: 'Skills',
    groups: [
      { title: 'Marketing', icon: 'megaphone', chips: ['Social media campaigns', 'Meta ads', 'TikTok ads', 'Competitor research', 'Cost budgeting'] },
      { title: 'Working tools', icon: 'briefcase', chips: ['Microsoft 365', 'Word', 'Excel', 'PowerPoint', 'Google Workspace'] },
      { title: 'Editing tools', icon: 'video', chips: ['CapCut (Global and Chinese)', 'Canva', 'Snapseed'] },
    ],
  },
  contact: {
    title: "Let's work together.",
    lead: "For social media campaigns, short-form video or fashion collaborations, get in touch.",
    links: [
      { label: 'Email', value: 'somnangpan12@gmail.com', href: 'mailto:somnangpan12@gmail.com' },
      { label: 'Phone', value: '+855 96 512 3127', href: 'tel:+855965123127' },
      { label: 'Telegram', value: '@Somnang_Pan', href: 'https://t.me/Somnang_Pan', external: true },
      { label: 'Facebook', value: 'Somnang Pan', href: 'https://www.facebook.com/pan.somnang.5/', external: true },
    ],
  },
  footer: '© 2026 Pan Somnang',
};
