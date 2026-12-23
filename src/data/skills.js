import images from '../assets';

export const skillGroups = [
  {
    title: 'Web interfaces',
    items: [
      { name: 'ReactJS', icon: images.react },
      { name: 'JavaScript', icon: images.javascript },
      { name: 'HTML', icon: images.html },
      { name: 'CSS', icon: images.css },
      { name: 'SCSS', icon: images.scss },
      { name: 'Bootstrap', icon: images.bootstrap },
    ],
  },
  {
    title: 'Desktop and Android apps',
    items: [
      { name: 'Electron', icon: images.electron },
      { name: 'Java', icon: images.java },
    ],
  },
  {
    title: 'Everyday tools',
    items: [
      { name: 'Git', icon: images.git },
      { name: 'Vite', icon: images.vite },
      { name: 'npm', icon: images.npm },
    ],
  },
];
