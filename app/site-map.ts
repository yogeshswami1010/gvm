export const institutionDirectory = [
  { name: 'Basic Public School', detail: 'Values-based school education', image: '/institutions/basic-public-school.jpeg', position: '50% 50%', href: '/basic-public-school', group: 'Schools' },
  { name: 'Balbari Montessori School', detail: 'Foundations for lifelong learning', image: '/institutions/balbari.jpeg', position: '50% 40%', href: '/balbari-montessori-school', group: 'Schools' },
  { name: 'Meera Niketan Senior Secondary School', detail: 'School education', image: '/institutions/meera-niketan.png', position: '50% 45%', href: '/meera-niketan', group: 'Schools' },
  { name: 'IASE Deemed University', detail: 'Higher education & research', image: '/institutions/iase-deemed.jpeg', position: '50% 55%', href: '/iase-university', group: 'Higher education' },
  { name: 'Shri Bhanwar Lal Dugar Ayurveda Vishva Bharti', detail: 'Ayurveda education', image: '/gvm-activities.png', position: '50% 40%', href: '/ayurveda-college', group: 'Higher education' },
  { name: 'Swami Shri Ramsharan Ji College of Pharmacy', detail: 'Pharmacy education', image: '/gvm-campus-aerial.jpg', position: '50% 50%', href: '/pharmacy-college', group: 'Higher education' },
  { name: 'Gaushala Gandhi Vidhya Mandir', detail: 'Care, conservation & compassion', image: '/gvm-cattle.jpg', position: '50% 50%', href: '/gaushala', group: 'Community & service' },
  { name: 'Krishi Vigyan Kendra', detail: 'Agriculture & rural development', image: '/gvm-campus-aerial.jpg', position: '50% 25%', href: '/krishi-vigyan-kendra', group: 'Community & service' },
  { name: 'Balgarh', detail: 'Part of the GVM community', image: '/institutions/balbari.jpeg', position: '50% 50%', href: '/balgarh', group: 'Community & service' },
];

export const navigationGroups = [
  { label: 'About GVM', href: '/about', description: 'Our story, purpose and people.', items: [
    { label: 'Our Story', href: '/our-story' }, { label: 'Our Founder', href: '/founder' }, { label: 'Vision & Mission', href: '/vision-mission' }, { label: 'Our Team', href: '/team' },
  ] },
  { label: 'Institutions', href: '/institutions', description: 'Nine institutions. One shared purpose.', items: institutionDirectory.map(item => ({ label: item.name, href: item.href })) },
  { label: 'Our Work', href: '/our-work', description: 'Learning that reaches beyond the classroom.', items: [
    { label: 'Education', href: '/education' }, { label: 'Healthcare', href: '/healthcare' }, { label: 'Rural Development', href: '/rural-development' }, { label: 'Gaushala', href: '/gaushala' }, { label: 'Child Welfare', href: '/bal-griha' },
  ] },
  { label: 'Life at GVM', href: '/life-at-gvm', description: 'A community to learn, serve and belong to.', items: [
    { label: 'Campus Life', href: '/campus-life' }, { label: 'Events', href: '/events' }, { label: 'Gallery', href: '/gallery' },
  ] },
];
