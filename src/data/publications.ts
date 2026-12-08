import type { ImageMetadata } from 'astro';
import gammaRayImaging from '../assets/publications/gamma-ray-imaging.png';
import perovskiteGrapheneArray from '../assets/publications/perovskite-graphene-array.png';
import photosynapseArray from '../assets/publications/photosynapse-array.png';

export interface Publication {
  title: string;
  authors: string;
  venue: string;
  year: number;
  doi?: string;
  url?: string;
  selectedOrder?: number;
  credit?: string;
  figure?: { src: ImageMetadata; alt: string };
}

// Wrap Jiahe Zhang's name in vertical bars. Append # for equal contribution or * for correspondence.
export const publications: Publication[] = [
  {
    title: 'A Universal Monolithic Integration Strategy for Perovskite Single Crystals via Ionic-Liquid-Mediated Chemical Welding',
    authors: 'Yida Gao, |Jiahe Zhang|, Guanhua Dun, Ruolong Zhou, Hexuan Wang, Zi Wang, Yi Yang, Dan Xie, and Tian-Ling Ren*',
    venue: 'IEEE ICEPT',
    year: 2026,
    doi: '10.1109/ICEPT71373.2026.11690071',
  },
  {
    title: 'Sensitive x-ray and extended near-infrared detection with doped perovskite single crystal',
    authors: 'Ruolong Zhou, Xiangshun Geng, Xiao Liu, |Jiahe Zhang|, Guanhua Dun, Yida Gao, and colleagues',
    venue: 'Applied Physics Letters',
    year: 2026,
    doi: '10.1063/5.0311168',
  },
  {
    title: 'A-site modulated lead-free perovskite with ultra-low dark current noise for Visible and X-ray detection',
    authors: 'Hexuan Wang, Guanhua Dun, |Jiahe Zhang|, Zi Wang, Yida Gao, Ruolong Zhou, Jiali Peng, Dan Xie, Yi Yang, and Tianling Ren*',
    venue: 'IEEE EDTM',
    year: 2026,
    doi: '10.1109/EDTM65772.2026.11496863',
  },
  {
    title: 'Ultra-wide spectrum photosynapse array with 64k-scale for neuromorphic fusion imaging',
    authors: 'Guan-Hua Dun#, |Jia-He Zhang|#, Xin-Xing Xie, Ken Qin, Daixuan Wu, Jia-Li Peng, He-Xuan Wang, Zi Wang, Hua-Jing Fang, Dan Xie, He Tian, Yi Yang, and Tian-Ling Ren*',
    venue: 'Nature Communications',
    year: 2025,
    doi: '10.1038/s41467-025-66810-9',
    selectedOrder: 2,
    credit: 'Co-first author',
    figure: {
      src: photosynapseArray,
      alt: 'A gloved hand holding a transparent photosynapse array.',
    },
  },
  {
    title: 'Self-Powered X-Ray Detectors Enabled by Perovskite P-I-N Heterojunction',
    authors: 'Zi Wang, Guan-Hua Dun, Yuhan Wang, He-Xuan Wang, Ken Qin, |Jiahe Zhang|, Jiali Peng, Xiangshun Geng, Dan Xie, He Tian, Yi Yang, and Tian-Ling Ren*',
    venue: 'IEEE Electron Device Letters',
    year: 2025,
    doi: '10.1109/LED.2025.3608939',
  },
  {
    title: 'High-Sensitivity Perovskite γ-Ray Detectors Enhanced by Device Engineering Toward Energy Spectroscopy Imaging',
    authors: 'Ken Qin#, |Jia-He Zhang|#, Ruo-Long Zhou, Xue Sun, He-Xuan Wang, Jia-Li Peng, Min-Shu Zhang, Guan-Hua Dun, Dan Xie, He Tian, Yi Yang, and Tian-Ling Ren*',
    venue: 'Advanced Science',
    year: 2025,
    doi: '10.1002/advs.202503597',
    selectedOrder: 3,
    credit: 'Co-first author',
    figure: {
      src: gammaRayImaging,
      alt: 'Gamma-ray detector array with a measured energy spectrum and reconstructed spectral image.',
    },
  },
  {
    title: 'Band Tailoring Enabled Perovskite Devices for X-Ray to Near-Infrared Photodetection',
    authors: 'Yi-Chu He, Guan-Hua Dun, Jun Deng, Jia-Li Peng, Ken Qin, |Jia-He Zhang|, Xiang-Shun Geng, Min-Shu Zhang, Ze-Shu Wang, Yan Xie, Zhao-Qiang Bai, Dan Xie, He Tian, Yi Yang, and Tian-Ling Ren*',
    venue: 'Advanced Science',
    year: 2025,
    doi: '10.1002/advs.202414259',
  },
  {
    title: 'All-in-one perovskite memristor with tunable photoresponsivity',
    authors: 'Guan-Hua Dun, Yuan-Yuan Li, Hai-Nan Zhang, and colleagues, including |Jia-He Zhang|',
    venue: 'InfoMat',
    year: 2025,
    doi: '10.1002/inf2.12619',
  },
  {
    title: 'Hybrid Integrated Lead-Free Perovskite/Graphene Array Toward High-Responsivity In-Sensor Computing',
    authors: '|Jiahe Zhang|, Guan-Hua Dun, Ken Qin, Ruolong Zhou, Zeshu Wang, Jiali Peng, Xiangshun Geng, Dan Xie, He Tian, Yi Yang, and Tian-Ling Ren*',
    venue: 'IEEE Electron Device Letters',
    year: 2024,
    doi: '10.1109/LED.2024.3465790',
    selectedOrder: 1,
    credit: 'First author',
    figure: {
      src: perovskiteGrapheneArray,
      alt: 'Perovskite and graphene detector schematic showing gold electrodes, a silicon dioxide layer, and a silicon substrate.',
    },
  },
  {
    title: 'In Situ Crystal Growth and Fusing-Confined Engineering of Quasi-Monocrystalline Perovskite Thick Junctions for X-ray Detection and Imaging',
    authors: 'Jiali Peng, Jingao Yang, Zhenglin Jia, Minshu Zhang, Ken Qin, Guan-Hua Dun, |Jiahe Zhang|, and colleagues',
    venue: 'ACS Nano',
    year: 2024,
    doi: '10.1021/acsnano.4c09823',
  },
  {
    title: 'Straight Manipulation Annealing in a Solvent Atmosphere for Quality-Improved Cs₂AgBiBr₆ Perovskites',
    authors: 'Ken Qin, Guan-Hua Dun, Yuhang Li, Rui Zhao, Xiang-Shun Geng, |Jia-He Zhang|, Min-Shu Zhang, and colleagues',
    venue: 'ACS Applied Materials & Interfaces',
    year: 2023,
    doi: '10.1021/acsami.3c05221',
  },
];

export const selectedPublications = publications
  .filter((paper) => paper.selectedOrder !== undefined)
  .sort((first, second) => first.selectedOrder! - second.selectedOrder!);
