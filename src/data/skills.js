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
      { name: 'Material UI', icon: images.materialui },
    ],
  },
  {
    title: 'Desktop and mobile apps',
    items: [
      { name: 'Electron', icon: images.electron },
      { name: 'Flutter', icon: images.flutter },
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
