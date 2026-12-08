import perovskiteArt from '../assets/research-perovskite.svg?url';
import computingArt from '../assets/research-computing.svg?url';

export const profile = {
  name: 'Jiahe Zhang',
  tabTitle: 'jhZhang',
  affiliation: 'School of Integrated Circuits, Tsinghua University',
  description:
    'Jiahe Zhang is a Ph.D. student at Tsinghua University researching intelligent optoelectronic sensing and imaging.',
  advisorUrl: 'https://www.sic.tsinghua.edu.cn/en/info/1078/1373.htm',
  email: 'zjh23@mails.tsinghua.edu.cn',
  scholar: 'https://scholar.google.com/citations?user=hbNQB1UAAAAJ&hl=en',
};

export const research = [
  {
    title: 'Optoelectronic Materials & Devices',
    summary:
      'I study the growth and processing of emerging semiconductors, including halide perovskites. Through junction and interface engineering, I aim to improve charge collection and suppress dark current for sensitive X-ray detection at low doses.',
    detail: 'Semiconductor processing · Device engineering · X-ray detection',
    illustration: perovskiteArt,
  },
  {
    title: 'ROIC Design & Integration',
    summary:
      'I aim to design TFT backplanes and CMOS readout circuits tailored to the electrical characteristics of detectors for low-noise, high-frame-rate acquisition. I also explore heterogeneous integration of sensing layers with these platforms to enable high-resolution X-ray imaging with large pixel arrays.',
    detail: 'TFT & CMOS · Heterogeneous integration · X-ray imaging',
  },
  {
    title: 'In-Sensor Computing',
    summary:
      'I explore how optoelectronic devices and arrays can process visual signals as they capture light. By bringing operations such as image preprocessing and multispectral fusion into the sensing hardware, I aim to support energy-efficient machine vision and hardware security.',
    detail: 'Image preprocessing · Multispectral fusion · Machine vision',
    illustration: computingArt,
  },
];

export const education = [
  {
    institution: 'Tsinghua University',
    degree: 'PhD in Integrated Circuit Science and Engineering',
    school: 'School of Integrated Circuits',
    date: '2023–present',
    seal: 'tsinghua-seal.webp',
  },
  {
    institution: 'Wuhan University',
    degree: 'BEng in Microelectronics Science and Engineering',
    school: 'Honors College',
    date: '2019–2023',
    seal: 'wuhan-seal.webp',
  },
];

export const honors = [
  { title: 'First-Class Graduate Scholarship for Overall Excellence', organization: 'Tsinghua University', date: '2024–2026' },
  { title: 'Merit Student Award', organization: 'Tsinghua University', date: '2026' },
  { title: 'Wiley China Excellent Author Program', organization: 'Wiley', date: '2024' },
  { title: 'National Scholarship for Undergraduate Students', organization: 'Ministry of Education, China', date: '2022' },
  { title: 'First-Class Outstanding Student Scholarship', organization: 'Wuhan University', date: '2019–2021' },
];
