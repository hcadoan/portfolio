import bachkhoaict from '../assets/projects/bachkhoaict.webp';
import trebig from '../assets/projects/trebig.webp';
import farmstay from '../assets/projects/farmstay.webp';
import shopee from '../assets/projects/shopee.webp';
import web3Band from '../assets/projects/web3-band.webp';
import suitcase from '../assets/projects/suitcase.webp';

// platforms: used by the filter above the project grid
// tone: background of the image panel (blue | sky | mist | ink)
// linkPreview and linkCode are optional
export const projects = [
  {
    id: 'bachkhoaict',
    title: 'BachKhoaICT',
    description: 'Mobile app for managing Android media players and what they play.',
    points: [
      'Adds devices by ID and assigns them to users, with admin and user roles',
      'Uploads and deletes media, and controls playback remotely',
      'Schedules when media plays',
    ],
    techs: ['Flutter', 'Cubit', 'MQTT Client', 'Firebase'],
    platforms: ['Mobile'],
    tone: 'mist',
    image: bachkhoaict,
    imageAlt: 'Six BachKhoaICT app screens: profile, dashboard, devices, videos, playback and new schedule',
  },
  {
    id: 'farmstay',
    title: 'Farmstay',
    description: 'Web and Android apps for people who rent and look after farmstay areas.',
    points: [
      'Reads sensor values and warns when they pass a threshold',
      'Controls smart devices in the rented area',
      'Signs users in and protects their accounts',
    ],
    techs: ['Java', 'XML', 'ReactJS'],
    platforms: ['Web', 'Mobile'],
    tone: 'sky',
    image: farmstay,
    imageAlt: 'Farmstay web login page behind four Android screens showing sensors, devices and farm listings',
    linkCode: 'https://github.com/hcadoan/farmstay',
  },
  {
    id: 'trebig',
    title: 'Trebig desktop app',
    description:
      'Admin app for managing the applications people use on in-car Android screens, along with users, codes and banners.',
    techs: ['ReactJS', 'Electron', 'JavaScript'],
    platforms: ['Desktop'],
    tone: 'ink',
    image: trebig,
    imageAlt: 'Trebig desktop app sign-in window',
    linkCode: 'https://github.com/hcadoan/react-electron',
  },
  {
    id: 'suitcase',
    title: 'Suitcase luggage management',
    description: 'Android app to add, edit and remove suitcases, and locate each one to help prevent theft.',
    techs: ['Java', 'XML'],
    platforms: ['Mobile'],
    tone: 'blue',
    image: suitcase,
    imageAlt: 'Four Android screens: suitcase list, log in, sign up and delete confirmation',
    linkCode: 'https://github.com/hcadoan/vali_app',
  },
  {
    id: 'shopee',
    title: 'Shopee interface',
    description: 'A rebuild of the Shopee storefront with home, login and registration pages.',
    techs: ['HTML', 'CSS', 'JavaScript'],
    platforms: ['Web'],
    tone: 'mist',
    image: shopee,
    imageAlt: 'Shopee home page in front of the login and registration pages',
    linkPreview: 'https://hcadoan.github.io/shoppe_f8/',
    linkCode: 'https://github.com/hcadoan/shoppe_f8',
  },
  {
    id: 'web3-band',
    title: 'Web3 Band interface',
    description: 'A website for a band, with tour dates and a contact page.',
    techs: ['HTML', 'CSS', 'JavaScript'],
    platforms: ['Web'],
    tone: 'sky',
    image: web3Band,
    imageAlt: 'Band website showing tour dates, contact and introduction sections',
    linkPreview: 'https://hcadoan.github.io/w3_band/',
    linkCode: 'https://github.com/hcadoan/w3_band',
  },
];
