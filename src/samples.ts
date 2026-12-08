import type { Locale } from './i18n';

export interface LegendItem {
  color: string;
  label: string;
}

interface SampleImage {
  src: string;
  scenes: Record<Locale, { title: string; legend: LegendItem[] }>;
}

const COLORS = {
  road: '#804080',
  sidewalk: '#f423e8',
  vegetation: '#6b8e23',
  terrain: '#98fb98',
  building: '#464646',
  person: '#dc143c',
  bicycle: '#770b20',
  sky: '#4682b4',
  car: '#00008e',
} as const;

export const samples: SampleImage[] = [
  {
    src: '/sailens-sample-01.webp',
    scenes: {
      en: {
        title: 'Tree-lined path',
        legend: [
          { color: COLORS.road, label: 'Purple: road surface' },
          { color: COLORS.vegetation, label: 'Green: vegetation' },
          { color: COLORS.terrain, label: 'Light green: terrain' },
        ],
      },
      zh: {
        title: '树荫下的小路',
        legend: [
          { color: COLORS.road, label: '紫色：路面' },
          { color: COLORS.vegetation, label: '绿色：植被' },
          { color: COLORS.terrain, label: '浅绿色：地形' },
        ],
      },
      ja: {
        title: '木立の中の小道',
        legend: [
          { color: COLORS.road, label: '紫：路面' },
          { color: COLORS.vegetation, label: '緑：植生' },
          { color: COLORS.terrain, label: '薄緑：地形' },
        ],
      },
    },
  },
  {
    src: '/sailens-sample-02.webp',
    scenes: {
      en: {
        title: 'Sidewalk with parked bicycles',
        legend: [
          { color: COLORS.road, label: 'Purple: road surface' },
          { color: COLORS.sidewalk, label: 'Bright pink: sidewalk' },
          { color: COLORS.bicycle, label: 'Dark red: bicycles' },
        ],
      },
      zh: {
        title: '停着自行车的人行道',
        legend: [
          { color: COLORS.road, label: '紫色：路面' },
          { color: COLORS.sidewalk, label: '亮粉色：人行道' },
          { color: COLORS.bicycle, label: '深红色：自行车' },
        ],
      },
      ja: {
        title: '自転車が並ぶ歩道',
        legend: [
          { color: COLORS.road, label: '紫：路面' },
          { color: COLORS.sidewalk, label: '明るいピンク：歩道' },
          { color: COLORS.bicycle, label: '暗い赤：自転車' },
        ],
      },
    },
  },
  {
    src: '/sailens-sample-03.webp',
    scenes: {
      en: {
        title: 'Indoor corridor with pedestrians',
        legend: [
          { color: COLORS.road, label: 'Purple: road surface' },
          { color: COLORS.building, label: 'Dark gray: buildings' },
          { color: COLORS.person, label: 'Red: people' },
        ],
      },
      zh: {
        title: '有行人的室内走廊',
        legend: [
          { color: COLORS.road, label: '紫色：路面' },
          { color: COLORS.building, label: '深灰色：建筑' },
          { color: COLORS.person, label: '红色：行人' },
        ],
      },
      ja: {
        title: '人が通る屋内通路',
        legend: [
          { color: COLORS.road, label: '紫：路面' },
          { color: COLORS.building, label: '濃い灰色：建物' },
          { color: COLORS.person, label: '赤：人' },
        ],
      },
    },
  },
  {
    src: '/sailens-sample-04.webp',
    scenes: {
      en: {
        title: 'Zebra crossing at an intersection',
        legend: [
          { color: COLORS.road, label: 'Purple: road surface' },
          { color: COLORS.vegetation, label: 'Green: vegetation' },
          { color: COLORS.sky, label: 'Blue: sky' },
        ],
      },
      zh: {
        title: '路口的斑马线',
        legend: [
          { color: COLORS.road, label: '紫色：路面' },
          { color: COLORS.vegetation, label: '绿色：植被' },
          { color: COLORS.sky, label: '蓝色：天空' },
        ],
      },
      ja: {
        title: '交差点の横断歩道',
        legend: [
          { color: COLORS.road, label: '紫：路面' },
          { color: COLORS.vegetation, label: '緑：植生' },
          { color: COLORS.sky, label: '青：空' },
        ],
      },
    },
  },
  {
    src: '/sailens-sample-05.webp',
    scenes: {
      en: {
        title: 'Road lined with parked cars',
        legend: [
          { color: COLORS.road, label: 'Purple: road surface' },
          { color: COLORS.vegetation, label: 'Green: vegetation' },
          { color: COLORS.car, label: 'Dark blue: cars' },
        ],
      },
      zh: {
        title: '路边停放的汽车',
        legend: [
          { color: COLORS.road, label: '紫色：路面' },
          { color: COLORS.vegetation, label: '绿色：植被' },
          { color: COLORS.car, label: '深蓝色：汽车' },
        ],
      },
      ja: {
        title: '車が並ぶ道路',
        legend: [
          { color: COLORS.road, label: '紫：路面' },
          { color: COLORS.vegetation, label: '緑：植生' },
          { color: COLORS.car, label: '濃い青：車' },
        ],
      },
    },
  },
  {
    src: '/sailens-sample-06.webp',
    scenes: {
      en: {
        title: 'Open plaza in front of a building',
        legend: [
          { color: COLORS.road, label: 'Purple: road surface' },
          { color: COLORS.building, label: 'Dark gray: buildings' },
          { color: COLORS.sky, label: 'Blue: sky' },
        ],
      },
      zh: {
        title: '建筑前的开阔广场',
        legend: [
          { color: COLORS.road, label: '紫色：路面' },
          { color: COLORS.building, label: '深灰色：建筑' },
          { color: COLORS.sky, label: '蓝色：天空' },
        ],
      },
      ja: {
        title: '建物の前に広がる広場',
        legend: [
          { color: COLORS.road, label: '紫：路面' },
          { color: COLORS.building, label: '濃い灰色：建物' },
          { color: COLORS.sky, label: '青：空' },
        ],
      },
    },
  },
  {
    src: '/sailens-sample-07.webp',
    scenes: {
      en: {
        title: 'Entrance with glass doors',
        legend: [
          { color: COLORS.road, label: 'Purple: road surface' },
          { color: COLORS.sidewalk, label: 'Bright pink: sidewalk' },
          { color: COLORS.building, label: 'Dark gray: buildings' },
        ],
      },
      zh: {
        title: '带玻璃门的入口',
        legend: [
          { color: COLORS.road, label: '紫色：路面' },
          { color: COLORS.sidewalk, label: '亮粉色：人行道' },
          { color: COLORS.building, label: '深灰色：建筑' },
        ],
      },
      ja: {
        title: 'ガラス扉のある入口',
        legend: [
          { color: COLORS.road, label: '紫：路面' },
          { color: COLORS.sidewalk, label: '明るいピンク：歩道' },
          { color: COLORS.building, label: '濃い灰色：建物' },
        ],
      },
    },
  },
];
