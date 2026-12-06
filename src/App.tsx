import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { FileCard } from '@instinct/files';
import portraitUrl from './assets/portrait.webp';
import shotTisethor from './assets/cover-tisethor.png';
import shotTsuki from './assets/cover-tsuki.png';
import shotRuwaid from './assets/cover-ruwaid.png';
import shotAtrak from './assets/cover-atrak.png';
import pageTisethor from './assets/shot-tisethor.webp';
import pageTsuki from './assets/shot-tsuki.webp';
import pageRuwaid from './assets/shot-ruwaid.webp';
import pageAtrak from './assets/shot-atrak.webp';

type Project = {
    id: string;
    name: string;
    kind: string;
    line: string;
    href: string;
    img: string;
    page: string;
    // null means no verified source exists yet: the field is shown as a draft
    // for Zaid to write, never filled with a guess
    problem: string | null;
    role: string | null;
    solution: string;
};

const PROJECTS: Project[] = [
    {
        id: 'tisethor',
        kind: 'E-commerce demo',
        name: 'TISETHOR',
        line: 'Fictional beauty brand, built as a front-end storefront: home, shop, brand story and a demo bag.',
        href: 'https://zaidfayek9.github.io/tisethor-demo/',
        img: shotTisethor,
        page: pageTisethor,
        problem: null,
        role: null,
        solution:
            'A front-end storefront for a fictional beauty brand: a home page, a shop, the brand story and a demo bag. The imagery is concept imagery, not real people or products.',
    },
    {
        id: 'tsuki',
        kind: 'Restaurant website',
        name: 'Tsuki Mansoura',
        line: 'Arabic sushi restaurant site: a scroll-told origin story, then the menu, offers, chef, hours and booking.',
        href: 'https://zaidfayek9.github.io/tsuki-mansoura/',
        img: shotTsuki,
        page: pageTsuki,
        problem: null,
        role: null,
        solution:
            'An Arabic sushi restaurant site: an origin story told as you scroll, then the menu, the offers, the chef, the hours and a booking step.',
    },
    {
        id: 'ruwaid',
        kind: 'Concept site',
        name: 'Rowaid',
        line: 'Arabic winter-clothes concept: a rack of three hangers, a design flow that picks the piece and its colour, and a photo-to-embroidery preview.',
        href: 'https://zaidfayek9.github.io/ruwaid-v6-site/',
        img: shotRuwaid,
        page: pageRuwaid,
        problem: null,
        role:
            'Product. The idea and the problem definition, the user experience and its flows, choosing the solutions and the technical decisions, reviewing the code and testing the build, and analysing problems and improving performance.',
        solution:
            'A concept site for a small Arabic winter-clothes house. It opens on an intro, then a home with a rack of three wooden hangers on an iron stand. The design flow asks which piece you want, sweater, bag or trousers, then its colour; مساحتك takes a photo for an embroidered-portrait preview that runs in the browser and is never uploaded. There is no product grid, no prices and no cart: the site presents the idea, not a shop.',
    },
    {
        id: 'atrak',
        kind: 'Product catalogue',
        name: 'Atrak Yafooh',
        line: 'Arabic perfume house: eight fragrances filtered by family, each with its notes and price, plus a quote request.',
        href: 'https://zaidfayek9.github.io/atrak-yafooh/',
        img: shotAtrak,
        page: pageAtrak,
        problem: null,
        role: null,
        solution:
            'An Arabic perfume house: eight fragrances filtered by family, each with its notes and its price, and a quote request.',
    },
];

// a frame only ever gets the site's own home: no hash, no query, no inner route
const rootHref = (href: string) => href.split('#')[0].split('?')[0];

const AXES = [
    { key: 'problem', label: 'Problem / Idea' },
    { key: 'role', label: 'My Role' },
    { key: 'solution', label: 'The Solution' },
] as const;

// every line here is a translation of the scope Zaid wrote in 01 §6, nothing added
const PACKAGES = [
    {
        name: 'Starter',
        scope: 'For a small project or a clear, specific need.',
        points: ['Landing page or a simple site', 'The content and main sections that specific purpose needs', 'Responsive on every screen'],
    },
    {
        name: 'Business',
        scope: 'For a business or a company that needs a complete, multi-page online presence.',
        points: [
            'Multi-page site',
            'Custom design and a clear organisation of the content',
            'A page structure that presents the business, its services and its information',
            'Responsive on every screen',
        ],
    },
    {
        name: 'Complete',
        scope: 'For larger projects that need deeper planning and a wider experience.',
        points: [
            'Deeper planning of the project needs',
            'More pages and experiences according to the scope',
            'Custom interactions and functions defined by the requirements',
            'Responsive on every screen',
        ],
    },
];


const CORE = ['HTML', 'CSS', 'JavaScript', 'Front-end development'];
const EVIDENCED = ['React 19', 'TypeScript', 'Vite', 'React Router 7'];

// the inquiry form asks three questions, one per screen, in this order
const QUESTIONS = [
    { key: 'help', label: 'How can I help?', hint: 'What do you need' },
    { key: 'goal', label: 'What is your goal?', hint: 'What it should achieve' },
    { key: 'contact', label: 'Your number or email', hint: 'Phone or email' },
];

function Strap() {
    // variant C: a real web. Radial spokes out of the card's top centre and
    // four rings crossing them, drawn thin and geometric, plus a small spider
    // on one strand. It hangs from the top edge and swings with the card.
    return (
        <span className="zaid-web" aria-hidden="true">
            <svg viewBox="0 0 300 200" preserveAspectRatio="none" aria-hidden="true">
                <path className="zaid-web-line" d="M150.0 196.0 L0.0 147.3 M150.0 196.0 L0.0 87.0 M150.0 196.0 L7.6 0.0 M150.0 196.0 L86.3 0.0 M150.0 196.0 L150.0 0.0 M150.0 196.0 L213.7 0.0 M150.0 196.0 L292.4 0.0 M150.0 196.0 L300.0 87.0 M150.0 196.0 L300.0 147.3" />
                <path className="zaid-web-line" d="M117.7 185.5 L122.5 176.0 L130.0 168.5 L139.5 163.7 L150.0 162.0 L160.5 163.7 L170.0 168.5 L177.5 176.0 L182.3 185.5 M92.9 177.5 L101.5 160.7 L114.7 147.5 L131.5 138.9 L150.0 136.0 L168.5 138.9 L185.3 147.5 L198.5 160.7 L207.1 177.5 M66.3 168.8 L78.8 144.3 L98.3 124.8 L122.8 112.3 L150.0 108.0 L177.2 112.3 L201.7 124.8 L221.2 144.3 L233.7 168.8 M39.7 160.2 L56.2 127.8 L81.8 102.2 L114.2 85.7 L150.0 80.0 L185.8 85.7 L218.2 102.2 L243.8 127.8 L260.3 160.2 M13.0 151.5 L33.5 111.4 L65.4 79.5 L105.5 59.0 L150.0 52.0 L194.5 59.0 L234.6 79.5 L266.5 111.4 L287.0 151.5" />
                <path className="zaid-web-legs" d="M78.8 144.3 l-3.4 -3.2 M78.8 144.3 l-4.0 0.2 M78.8 144.3 l-3.4 3.4 M78.8 144.3 l3.4 -3.2 M78.8 144.3 l4.0 0.2 M78.8 144.3 l3.4 3.4" />
                <circle className="zaid-web-spider" cx="78.8" cy="144.3" r="2.6" />
            </svg>
        </span>
    );
}

const WEB_MOBILE = `<svg viewBox="0 0 258 300" preserveAspectRatio="none" aria-hidden="true"><path class="w-frame" d="M258.2 149.7 L256.3 181.9 L245.7 213.8 L234.7 239 L215 261.2 L192 278.2 L172.2 296.9 L142.9 304.4 L114.4 302.6 L86.8 294 L67.5 279.7 L45.2 260.3 L27.7 239.2 L13.9 207.2 L0.2 180.4 L0.9 153.3 L0.4 114.5 L13.3 86.4 L21.9 58.1 L41.1 35.2 L65 25.9 L87.1 11.4 L115.3 -3.5 L139.7 0.8 L168.3 1.8 L191.6 20.1 L210.6 39.7 L234.2 60.8 L249 87.4 L253.6 121.7 L258.2 149.7"/><path class="w-radii" d="M140.6 150 L258.2 149.7 M140.3 152.8 L256.3 181.9 M139.5 155.7 L245.7 213.8 M138.4 157.9 L234.7 239 M136.8 160 L215 261.2 M134.8 161.7 L192 278.2 M132.8 162.8 L172.2 296.9 M130.2 163.4 L142.9 304.4 M127.7 163.4 L114.4 302.6 M125.3 162.8 L86.8 294 M123.4 161.8 L67.5 279.7 M121.3 160.1 L45.2 260.3 M119.7 158.2 L27.7 239.2 M118.3 155.3 L13.9 207.2 M117.6 152.7 L0.2 180.4 M117.4 150.3 L0.9 153.3 M117.7 146.9 L0.4 114.5 M118.5 144.2 L13.3 86.4 M119.7 142 L21.9 58.1 M121.3 139.9 L41.1 35.2 M123 138.4 L65 25.9 M125.2 137.3 L87.1 11.4 M127.8 136.6 L115.3 -3.5 M130 136.5 L139.7 0.8 M132.4 137.1 L168.3 1.8 M134.7 138.2 L191.6 20.1 M136.6 139.8 L210.6 39.7 M138.4 142 L234.2 60.8 M139.6 144.5 L249 87.4 M140.4 147.4 L253.6 121.7"/><path class="w-hub" d="M121.9 150 a7.1 10.8 0 1 0 14.2 0 a7.1 10.8 0 1 0 -14.2 0"/><path class="w-spiral" d="M258 150 L256.5 169.5 L252.8 188.6 L247 206.8 L239.2 224 L229.7 239.8 L218.4 254 L205.7 266.3 L191.8 276.5 L176.9 284.5 L161.3 290.2 L145.2 293.4 L129 294.2 L112.9 292.4 L97.1 288.3 L82 281.9 L67.8 273.2 L54.8 262.5 L43.1 249.9 L32.9 235.7 L24.4 220.2 L17.8 203.5 L13.2 186.1 L10.5 168.1 L9.9 150 L11.3 132 L14.7 114.4 L20 97.5 L27.2 81.6 L36 67.1 L46.4 54 L58.1 42.6 L71 33.2 L84.7 25.8 L99.2 20.6 L114 17.6 L129 16.9 L143.9 18.4 L158.4 22.3 L172.4 28.2 L185.5 36.2 L197.6 46.1 L208.4 57.7 L217.7 70.8 L225.6 85.2 L231.7 100.6 L236 116.7 L238.4 133.2 L239 150 L237.7 166.6 L234.6 182.9 L229.6 198.5 L223 213.1 L214.9 226.6 L205.3 238.7 L194.4 249.2 L182.6 257.9 L169.9 264.7 L156.5 269.5 L142.8 272.3 L129 272.9 L115.2 271.5 L101.8 268 L88.9 262.5 L76.8 255.1 L65.7 245.9 L55.7 235.2 L47 223.1 L39.8 209.9 L34.2 195.7 L30.2 180.8 L27.9 165.5 L27.4 150 L28.6 134.6 L31.5 119.6 L36.1 105.2 L42.2 91.7 L49.7 79.3 L58.6 68.1 L68.6 58.4 L79.5 50.4 L91.3 44.1 L103.6 39.6 L116.2 37.1 L129 36.5 L141.7 37.8 L154.1 41.1 L166 46.1 L177.2 53 L187.5 61.4 L196.7 71.3 L204.7 82.5 L211.4 94.7 L216.6 107.8 L220.2 121.6 L222.3 135.7 L222.8 150 L221.7 164.2 L219 178.1 L214.8 191.3 L209.2 203.8 L202.2 215.3 L194 225.6 L184.8 234.6 L174.7 242 L163.9 247.8 L152.5 252 L140.8 254.3 L129 254.9 L117.3 253.6 L105.8 250.6 L94.8 245.9 L84.5 239.6 L75 231.8 L66.5 222.7 L59.1 212.4 L52.9 201.1 L48.1 188.9 L44.7 176.3 L42.8 163.2 L42.3 150 L43.4 136.9 L45.8 124.1 L49.7 111.8 L54.9 100.3 L61.4 89.7 L68.9 80.1 L77.5 71.9 L86.8 65 L96.8 59.6 L107.3 55.8 L118.1 53.7 L129 53.2 L139.8 54.3 L150.4 57.1 L160.6 61.4 L170.1 67.2 L178.9 74.4 L186.7 82.9 L193.6 92.4 L199.2 102.8 L203.7 114 L206.8 125.8 L208.6 137.8 L209 150 L208.1 162.1 L205.8 173.9 L202.2 185.3 L197.4 195.9 L191.5 205.7 L184.5 214.5 L176.6 222.1 L168 228.5 L158.7 233.5 L149 237 L139.1 239 L129 239.4 L119 238.4 L109.2 235.8 L99.9 231.8 L91.1 226.4 L82.9 219.8 L75.7 212 L69.4 203.2 L64.1 193.5 L60 183.2 L57.1 172.4 L55.5 161.3 L55.1 150 L56 138.8 L58.1 127.9 L61.4 117.4 L65.8 107.6 L71.3 98.5 L77.8 90.4 L85 83.4 L93 77.5 L101.5 72.9 L110.5 69.7 L119.7 67.8 L129 67.4 L138.2 68.4 L147.3 70.7 L155.9 74.4 L164 79.4 L171.5 85.6 L178.2 92.7 L184.1 100.9 L188.9 109.8 L192.7 119.3 L195.4 129.3 L196.9 139.6 L197.3 150 L196.5 160.3 L194.5 170.4 L191.4 180.1 L187.3 189.2 L182.3 197.5 L176.3 205 L169.6 211.5 L162.2 216.9 L154.4 221.2 L146.1 224.2 L137.6 225.9 L129 226.3 L120.5 225.4 L112.1 223.2 L104.1 219.8 L96.6 215.2 L89.7 209.5 L83.5 202.9 L78.2 195.4 L73.7 187.1 L70.2 178.3 L67.7 169.1 L66.3 159.6 L66 150 L66.7 140.5 L68.5 131.2 L71.3 122.2 L75.1 113.8 L79.8 106.1 L85.3 99.2 L91.5 93.2 L98.3 88.2 L105.6 84.3 L113.2 81.5 L121.1 79.9 L129 79.6 L136.9 80.4 L144.6 82.4 L152 85.6 L158.9 89.8 L165.3 95 L171 101.2 L176 108.1 L180.1 115.7 L183.3 123.8 L185.6 132.4 L186.9 141.1 L187.2 150 L186.5 158.8 L184.9 167.4 L182.3 175.6 L178.8 183.4 L174.4 190.5 L169.4 196.9 L163.6 202.5 L157.3 207.1 L150.6 210.7 L143.6 213.3 L136.3 214.7 L129 215.1 L121.7 214.3 L114.6 212.4 L107.8 209.5 L101.4 205.6 L95.5 200.8 L90.2 195.1 L85.6 188.7 L81.8 181.7 L78.8 174.2 L76.7 166.3 L75.5 158.2 L75.2 150 L75.9 141.9 L77.4 133.9 L79.8 126.3 L83.1 119.2 L87 112.6 L91.7 106.7 L97 101.5 L102.8 97.3 L109 93.9 L115.5 91.6 L122.2 90.2 L129 89.9 L135.7 90.6 L142.3 92.3 L148.6 95 L154.5 98.7 L159.9 103.1 L164.8 108.4 L169.1 114.3 L172.6 120.7 L175.3 127.7 L177.3 135 L178.4 142.4 L178.7 150 L178.1 157.5 L176.6 164.8 L174.4 171.9 L171.4 178.5 L167.7 184.6 L163.4 190 L158.5 194.8 L153.2 198.7 L147.4 201.8 L141.4 204 L135.2 205.2 L129 205.5 L122.8 204.8 L116.7 203.2 L110.9 200.8 L105.5 197.4 L100.4 193.3 L95.9 188.5 L92 183 L88.8 177 L86.2 170.6 L84.4 163.9 L83.4 157 L83.1 150 L83.7 143.1 L85 136.3 L87.1 129.8 L89.8 123.7 L93.2 118.1 L97.2 113 L101.7 108.7 L106.7 105 L112 102.2 L117.5 100.2 L123.2 99 L129 98.8 L134.7 99.4 L140.3 100.8 L145.7 103.1 L150.7 106.2 L155.4 110 L159.5 114.5 L163.2 119.5 L166.2 125 L168.5 131 L170.2 137.2 L171.1 143.6 L171.3 150 L170.8 156.4 L169.6 162.7 L167.7 168.7 L165.2 174.3 L162 179.5 L158.4 184.1 L154.2 188.2 L149.6 191.5 L144.7 194.2 L139.6 196 L134.3 197.1 L129 197.3 L123.7 196.8 L118.5 195.4 L113.6 193.3 L108.9 190.4 L104.6 186.9 L100.8 182.8 L97.5 178.1 L94.7 173 L92.5 167.6 L91 161.8 L90.1 156 L89.9 150 L90.4 144.1 L91.5 138.3 L93.2 132.8 L95.6 127.6 L98.5 122.8 L101.9 118.5 L105.7 114.7 L110 111.6 L114.5 109.2 L119.2 107.5 L124.1 106.5 L129 106.3 L133.9 106.8 L138.7 108.1 L143.2 110 L147.5 112.6 L151.5 115.9 L155.1 119.7 L158.1 124 L160.7 128.7 L162.7 133.8 L164.1 139.1 L164.9 144.5 L165.1 150" pathLength="1"/><line class="w-thread" x1="129" y1="0" x2="129" y2="150"/></svg>`;
const WEB_DESKTOP = `<svg viewBox="0 0 340 400" preserveAspectRatio="none" aria-hidden="true"><path class="w-frame" d="M341.6 198.3 L335.4 237.9 L325.3 283 L305.3 310.7 L280 344.3 L254.2 369 L226.7 391.2 L187.6 397.9 L156.2 396.7 L117.7 391.6 L88.4 374.7 L60.4 349.2 L30 320.6 L11.4 279.5 L7.4 244.4 L-0.9 202.7 L3.6 157.1 L12.2 112.4 L30.6 79.9 L57.3 54.2 L85.7 18.6 L115.4 16.3 L155.3 1.9 L186.3 -2.7 L218.5 13.4 L252.2 25.1 L278.9 55 L310.7 83.6 L327.1 114.3 L337.3 159 L341.6 198.3"/><path class="w-radii" d="M185.3 199.8 L341.6 198.3 M185 203.4 L335.4 237.9 M183.9 207.4 L325.3 283 M182.6 210.3 L305.3 310.7 M180.2 213.4 L280 344.3 M177.7 215.5 L254.2 369 M175 217 L226.7 391.2 M171.6 217.9 L187.6 397.9 M168.7 217.9 L156.2 396.7 M165.3 217.1 L117.7 391.6 M162.6 215.8 L88.4 374.7 M160 213.6 L60.4 349.2 M157.7 210.6 L30 320.6 M155.9 207.1 L11.4 279.5 M155.1 204.1 L7.4 244.4 M154.7 200.2 L-0.9 202.7 M155.1 196.1 L3.6 157.1 M156.2 192.3 L12.2 112.4 M157.7 189.4 L30.6 79.9 M159.7 186.7 L57.3 54.2 M162.7 184.2 L85.7 18.6 M165 183 L115.4 16.3 M168.7 182.1 L155.3 1.9 M171.4 182.1 L186.3 -2.7 M174.5 182.8 L218.5 13.4 M177.4 184.2 L252.2 25.1 M180.1 186.5 L278.9 55 M182.5 189.6 L310.7 83.6 M183.9 192.4 L327.1 114.3 M185 196.3 L337.3 159"/><path class="w-hub" d="M160.7 200 a9.3 14.4 0 1 0 18.7 0 a9.3 14.4 0 1 0 -18.7 0"/><path class="w-spiral" d="M340 200 L338 226 L333.2 251.5 L325.7 275.9 L315.5 298.8 L302.9 320 L288.1 338.9 L271.4 355.4 L253 369.2 L233.4 379.9 L212.7 387.6 L191.5 392 L170 393.1 L148.6 390.8 L127.8 385.4 L107.8 376.8 L88.9 365.2 L71.6 350.9 L56 334.1 L42.5 315.1 L31.2 294.3 L22.4 271.9 L16.1 248.5 L12.5 224.4 L11.6 200 L13.4 175.7 L17.9 152.1 L25 129.3 L34.4 107.9 L46.2 88.2 L60 70.5 L75.5 55.2 L92.6 42.4 L111 32.3 L130.2 25.2 L150 21.1 L170 20.1 L189.9 22.2 L209.3 27.3 L228 35.3 L245.5 46.1 L261.7 59.4 L276.2 75 L288.8 92.7 L299.3 112.2 L307.6 133 L313.4 154.8 L316.7 177.3 L317.6 200 L315.9 222.6 L311.7 244.7 L305.1 265.9 L296.3 285.8 L285.4 304.1 L272.5 320.6 L258 334.9 L242.1 346.9 L225 356.2 L207.1 362.8 L188.6 366.6 L170 367.6 L151.5 365.7 L133.3 360.9 L116 353.5 L99.6 343.4 L84.5 331 L71 316.4 L59.3 299.9 L49.5 281.8 L41.8 262.5 L36.4 242.1 L33.3 221.2 L32.5 200 L34.1 178.9 L38 158.4 L44.1 138.6 L52.3 120.1 L62.5 103 L74.5 87.6 L88 74.3 L102.9 63.2 L118.8 54.5 L135.4 48.3 L152.6 44.7 L170 43.9 L187.3 45.6 L204.1 50.1 L220.3 57 L235.6 66.4 L249.6 77.9 L262.2 91.5 L273.1 106.9 L282.3 123.7 L289.4 141.8 L294.5 160.8 L297.4 180.3 L298.1 200 L296.6 219.6 L293 238.8 L287.3 257.2 L279.6 274.5 L270.2 290.4 L259 304.7 L246.4 317.1 L232.6 327.5 L217.7 335.6 L202.2 341.4 L186.2 344.7 L170 345.5 L153.9 343.8 L138.2 339.7 L123.1 333.2 L108.9 324.5 L95.8 313.7 L84.1 301.1 L73.9 286.8 L65.4 271 L58.7 254.2 L54 236.6 L51.3 218.4 L50.6 200 L52 181.7 L55.4 163.9 L60.7 146.7 L67.8 130.6 L76.7 115.8 L87.1 102.4 L98.8 90.9 L111.7 81.2 L125.5 73.7 L140 68.3 L154.9 65.2 L170 64.4 L185 66 L199.6 69.8 L213.7 75.9 L226.9 84 L239.1 94 L250 105.8 L259.5 119.2 L267.5 133.8 L273.7 149.5 L278.1 165.9 L280.6 182.9 L281.2 200 L279.9 217 L276.8 233.7 L271.8 249.6 L265.2 264.7 L256.9 278.5 L247.3 290.9 L236.3 301.7 L224.3 310.7 L211.4 317.7 L197.9 322.7 L184.1 325.6 L170 326.3 L156 324.8 L142.4 321.3 L129.3 315.7 L117 308.1 L105.6 298.7 L95.4 287.7 L86.6 275.3 L79.2 261.7 L73.4 247.1 L69.3 231.7 L67 216 L66.4 200 L67.6 184.1 L70.5 168.6 L75.1 153.8 L81.3 139.8 L89 126.9 L98 115.3 L108.2 105.3 L119.4 96.9 L131.4 90.3 L144 85.7 L156.9 83 L170 82.3 L183 83.7 L195.7 87 L207.9 92.2 L219.4 99.3 L230 108 L239.5 118.3 L247.7 129.8 L254.6 142.5 L260 156.1 L263.8 170.4 L266 185.1 L266.5 200 L265.4 214.8 L262.7 229.2 L258.4 243.1 L252.6 256.1 L245.5 268.1 L237.1 278.9 L227.6 288.3 L217.1 296.1 L206 302.2 L194.3 306.5 L182.2 309 L170 309.6 L157.9 308.4 L146 305.3 L134.7 300.4 L123.9 293.8 L114.1 285.7 L105.3 276.2 L97.6 265.4 L91.2 253.5 L86.2 240.9 L82.6 227.6 L80.6 213.9 L80 200 L81.1 186.2 L83.6 172.8 L87.6 159.9 L93 147.7 L99.7 136.5 L107.5 126.5 L116.4 117.8 L126.1 110.5 L136.5 104.8 L147.4 100.7 L158.6 98.4 L170 97.8 L181.3 99 L192.3 101.9 L202.9 106.5 L212.9 112.6 L222.1 120.1 L230.3 129 L237.5 139.1 L243.4 150.1 L248.1 161.9 L251.4 174.3 L253.3 187.1 L253.8 200 L252.9 212.8 L250.5 225.4 L246.8 237.4 L241.7 248.7 L235.5 259.1 L228.2 268.5 L220 276.6 L210.9 283.4 L201.2 288.7 L191.1 292.5 L180.6 294.6 L170 295.2 L159.5 294.1 L149.2 291.4 L139.3 287.2 L130 281.5 L121.5 274.4 L113.8 266.1 L107.1 256.8 L101.6 246.5 L97.2 235.5 L94.1 223.9 L92.3 212 L91.9 200 L92.8 188 L95 176.4 L98.5 165.2 L103.2 154.6 L109 144.9 L115.7 136.2 L123.4 128.6 L131.9 122.3 L140.9 117.3 L150.4 113.8 L160.1 111.8 L170 111.3 L179.8 112.3 L189.4 114.8 L198.6 118.8 L207.2 124.1 L215.2 130.7 L222.4 138.4 L228.6 147.1 L233.8 156.7 L237.8 167 L240.7 177.7 L242.3 188.8 L242.8 200 L241.9 211.1 L239.9 222 L236.6 232.5 L232.3 242.3 L226.9 251.3 L220.5 259.5 L213.4 266.5 L205.5 272.4 L197.1 277 L188.3 280.3 L179.2 282.2 L170 282.6 L160.9 281.7 L151.9 279.3 L143.4 275.7 L135.3 270.7 L127.9 264.6 L121.2 257.4 L115.4 249.3 L110.6 240.4 L106.8 230.8 L104.1 220.8 L102.6 210.4 L102.2 200 L103 189.6 L104.9 179.5 L107.9 169.7 L112 160.6 L117 152.2 L122.9 144.6 L129.6 138 L136.9 132.5 L144.7 128.2 L153 125.2 L161.4 123.4 L170 123 L178.5 123.9 L186.8 126.1 L194.8 129.5 L202.3 134.1 L209.3 139.8 L215.5 146.5 L220.9 154.1 L225.3 162.4 L228.9 171.3 L231.4 180.7 L232.8 190.3 L233.2 200 L232.4 209.7 L230.7 219.1 L227.8 228.2 L224.1 236.7 L219.4 244.6 L213.9 251.6 L207.7 257.7 L200.8 262.9 L193.5 266.9 L185.9 269.7 L178 271.3 L170 271.7 L162.1 270.9 L154.3 268.9 L146.9 265.7 L139.9 261.4 L133.4 256.1 L127.6 249.8 L122.6 242.8 L118.4 235 L115.1 226.7 L112.8 218 L111.5 209.1 L111.1 200 L111.8 191 L113.5 182.2 L116.1 173.7 L119.6 165.8 L124 158.5 L129.1 151.9 L134.9 146.2 L141.3 141.4 L148.1 137.7 L155.2 135.1 L162.6 133.5 L170 133.2 L177.4 133.9 L184.6 135.8 L191.5 138.8 L198.1 142.8 L204.1 147.8 L209.5 153.6 L214.1 160.1 L218 167.4 L221.1 175.1 L223.3 183.2 L224.5 191.6 L224.8 200 L224.2 208.4 L222.7 216.6 L220.2 224.5 L216.9 231.9 L212.9 238.7 L208.1 244.8 L202.7 250.1 L196.8 254.6 L190.4 258 L183.8 260.5 L176.9 261.9 L170 262.3 L163.1 261.6 L156.4 259.8 L149.9 257 L143.8 253.3 L138.3 248.7 L133.2 243.3 L128.9 237.1 L125.2 230.4 L122.4 223.2 L120.4 215.6 L119.2 207.9 L118.9 200 L119.5 192.2 L120.9 184.5 L123.2 177.2 L126.3 170.3 L130.1 163.9 L134.5 158.2 L139.5 153.3 L145.1 149.2 L151 145.9 L157.2 143.6 L163.5 142.3 L170 142 L176.4 142.6 L182.7 144.3 L188.7 146.9 L194.4 150.3 L199.6 154.6 L204.3 159.7 L208.3 165.4 L211.7 171.7 L214.4 178.4 L216.2 185.4 L217.3 192.7 L217.6 200" pathLength="1"/><line class="w-thread" x1="170" y1="0" x2="170" y2="200"/></svg>`;

function Projects() {
    // one stage for the whole section: the four covers sit side by side over
    // it, and picking one opens it to fill the stage with the project's own
    // live site, framed at full size. Nothing is drawn over the frame. While a
    // project is open the four small covers sit directly above the stage as its
    // switcher, so a visitor changes project without scrolling past the frame.
    const [openId, setOpenId] = useState<string | null>(null);
    // a phone cannot hold a usable live site inside a 342px frame, so there the
    // stage shows the project's own screenshot, labelled, with a way out
    const [narrow, setNarrow] = useState(false);
    // every open remounts the frame, so a visitor who wandered into a cart or a
    // deep route and came back always lands on the site's home page again
    const [opened, setOpened] = useState(0);
    const stage = useRef<HTMLDivElement | null>(null);
    const frame = useRef<HTMLIFrameElement | null>(null);
    const cards = useRef<Record<string, HTMLButtonElement | null>>({});
    const pending = useRef<{ rect: DOMRect; img: string } | null>(null);

    const reduced = () =>
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    useEffect(() => {
        const mq = window.matchMedia('(max-width: 900px)');
        const sync = () => setNarrow(mq.matches);
        sync();
        mq.addEventListener('change', sync);
        return () => mq.removeEventListener('change', sync);
    }, []);

    const open = (p: Project) => {
        const btn = cards.current[p.id];
        const shot = btn ? btn.querySelector<HTMLElement>('.zaid-shot') : null;
        const rect = shot ? shot.getBoundingClientRect() : null;
        pending.current = rect && rect.width > 0 ? { rect, img: p.img } : null;
        setOpenId(p.id);
        setOpened((n) => n + 1);
    };

    const back = () => {
        const id = openId;
        document.documentElement.classList.remove('zaid-frame-lock');
        setOpenId(null);
        requestAnimationFrame(() => {
            const card = id ? cards.current[id] : null;
            if (!card) return;
            card.scrollIntoView({ block: 'center', behavior: 'auto' });
            card.focus({ preventScroll: true });
        });
    };

    // the cover the visitor picked grows out of its own card into the stage
    // over 380ms, and the live frame comes up underneath it at 240ms
    useLayoutEffect(() => {
        const p = pending.current;
        pending.current = null;
        if (!openId) return;
        const title = document.querySelector<HTMLElement>('.zaid-cs-title');
        if (title) title.focus({ preventScroll: true });
        if (!p) return;
        const stageEl = stage.current;
        if (!stageEl) return;
        const el = frame.current;
        const show = () => { if (el) el.classList.add('is-in'); };
        const to = stageEl.getBoundingClientRect();
        if (reduced() || !to.width) {
            show();
            return;
        }
        const veil = document.createElement('div');
        veil.className = 'zaid-veil';
        veil.style.cssText =
            'position:fixed;pointer-events:none;z-index:80;' +
            `left:${p.rect.left}px;top:${p.rect.top}px;` +
            `width:${p.rect.width}px;height:${p.rect.height}px;` +
            `background-image:url("${p.img}");background-size:cover;background-position:center;`;
        document.body.appendChild(veil);
        const ease = 'cubic-bezier(0.23, 1, 0.32, 1)';
        const move =
            `left 340ms ${ease}, top 340ms ${ease}, width 340ms ${ease}, height 340ms ${ease}`;
        requestAnimationFrame(() => {
            veil.style.transition = move;
            veil.style.left = `${to.left}px`;
            veil.style.top = `${to.top}px`;
            veil.style.width = `${to.width}px`;
            veil.style.height = `${to.height}px`;
        });
        const t1 = window.setTimeout(show, 200);
        const t2 = window.setTimeout(() => {
            veil.style.transition = `${move}, opacity 140ms linear`;
            veil.style.opacity = '0';
        }, 260);
        const t3 = window.setTimeout(() => veil.remove(), 420);
        return () => {
            window.clearTimeout(t1);
            window.clearTimeout(t2);
            window.clearTimeout(t3);
            veil.remove();
        };
    }, [openId]);

    const project = openId ? PROJECTS.find((p) => p.id === openId) || null : null;
    const idx = project ? PROJECTS.findIndex((p) => p.id === project.id) + 1 : 0;
    const num = (n: number) => String(n).padStart(2, '0');

    const row = (big: boolean) => (
        <div className={big ? 'zaid-row zaid-row-big' : 'zaid-row'}>
            {PROJECTS.map((p) => {
                const active = p.id === openId;
                return (
                    <button
                        key={p.id}
                        type="button"
                        className="zaid-pcard"
                        aria-current={active ? 'true' : undefined}
                        ref={(el) => { cards.current[p.id] = el; }}
                        onClick={() => open(p)}
                    >
                        <span className="zaid-shot">
                            <img src={p.img} alt={`${p.name} cover`} width={1200} height={1500} loading="lazy" />
                        </span>
                        <span className="zaid-pname">{p.name}</span>
                        {big && <span className="zaid-pline">{p.line}</span>}
                    </button>
                );
            })}
        </div>
    );

    if (!project) {
        return (
            <div className="zaid-stage-block">
                <div className="zaid-stage" ref={stage}>
                    {row(true)}
                </div>
                <p className="zaid-stage-hint">
                    Pick a project and it opens here, live, at full size.
                </p>
            </div>
        );
    }

    return (
        <div
            className="zaid-stage-block"
            onKeyDown={(e) => { if (e.key === 'Escape') back(); }}
        >
            <div className="zaid-deck">
                <div className="zaid-deck-main">
                    <button type="button" className="zaid-cs-back" onClick={back}>
                        <span aria-hidden="true">&#8592;</span> Back to Selected Projects
                    </button>
                    <p className="zaid-deck-cat">
                        <span>{project.kind}</span>
                        <span className="zaid-deck-n">{num(idx)} / {num(PROJECTS.length)}</span>
                    </p>
                    <h3 className="zaid-cs-title" tabIndex={-1}>{project.name}</h3>
                    <p className="zaid-cs-line">{project.line}</p>
                    <a
                        className="zaid-deck-tab"
                        href={rootHref(project.href)}
                        target="_blank"
                        rel="noopener"
                    >
                        Open it in its own tab <span aria-hidden="true">&#8599;</span>
                    </a>
                </div>
                <div className="zaid-deck-side">
                    {row(false)}
                    <div className="zaid-ind" aria-hidden="true">
                        <span className="zaid-ind-line">
                            <span
                                className="zaid-ind-dot"
                                style={{ left: `${((idx - 1) / Math.max(PROJECTS.length - 1, 1)) * 100}%` }}
                            />
                        </span>
                        <span className="zaid-ind-num">{num(idx)} / {num(PROJECTS.length)}</span>
                    </div>
                </div>
            </div>

            <div className="zaid-stage zaid-stage-open" ref={stage}>
                {narrow ? (
                    <div className="zaid-stage-still">
                        <img
                            src={project.page}
                            alt={`A screenshot of the ${project.name} site, not the live site`}
                            width={800}
                            height={500}
                            loading="lazy"
                        />
                        <div className="zaid-still-bar">
                            <span className="zaid-still-note">Screenshot, not the live site</span>
                            <a className="zaid-btn zaid-ghost" href={rootHref(project.href)} target="_blank" rel="noopener">
                                Open the site <span aria-hidden="true">&#8599;</span>
                            </a>
                        </div>
                    </div>
                ) : (
                    <iframe
                        key={`${project.id}-${opened}`}
                        ref={frame}
                        className="zaid-frame"
                        src={rootHref(project.href)}
                        title={`${project.name}: the live project, running inside this page`}
                        loading="lazy"
                        onMouseEnter={() => document.documentElement.classList.add('zaid-frame-lock')}
                        onMouseLeave={() => document.documentElement.classList.remove('zaid-frame-lock')}
                    />
                )}
            </div>

            <dl className="zaid-cs-axes">
                {AXES.map((axis) => (
                    <div className="zaid-cs-axis" key={axis.key}>
                        <dt>{axis.label}</dt>
                        <dd>
                            {project[axis.key] ? (
                                project[axis.key]
                            ) : (
                                <span className="zaid-cs-draft">
                                    Draft, to be written by Zaid. Not published as fact.
                                </span>
                            )}
                        </dd>
                    </div>
                ))}
            </dl>

            <div className="zaid-cs-foot">
                <button type="button" className="zaid-cs-back" onClick={back}>
                    <span aria-hidden="true">&#8592;</span> Back to Selected Projects
                </button>
            </div>
        </div>
    );
}

function CardC() {
    // variant C, four beats: the spider comes down alone on its thread, spins
    // the web outward from the hub, the card drops onto the finished web, the
    // spider walks off, and the card swings on the web.
    const cardRef = useRef<HTMLDivElement>(null);
    const spiderRef = useRef<HTMLSpanElement>(null);
    const webRef = useRef<HTMLDivElement>(null);
    const ropeRef = useRef<SVGPathElement>(null);

    useEffect(() => {
        const card = cardRef.current;
        const sp = spiderRef.current;
        const web = webRef.current;
        if (!card || !sp || !web) return;

        const DROP = 900;      // beat 1: the spider descends
        const RADII = 400;     // radii appear
        const SPIRAL = 800;    // the spiral draws outward from the hub
        const CARD_IN = 900;   // beat 3: the card falls onto the web
        const SWING = 5200;    // beat 4: the measured pendulum
        const AMP = 20;        // first swing, in degrees
        const T_CARD = DROP + RADII + SPIRAL;   // 2100
        const T_LAND = T_CARD + CARD_IN;        // 3000
        const END = T_LAND + SWING;             // 8200
        const WALK = 1100;     // the spider clears the card and walks off the web
        // left, where both a 260px and a 148px card leave room to be seen
        const WALK_X = -210;
        const WALK_Y = -30;

        const apply = (t: number) => {
            // the spider: down the thread, waits at the hub, then walks off the
            // web and out of the frame while the card drops in front of it
            let sx = 0;
            let sy = 0;
            let so = 1;
            if (t < DROP) {
                sy = -250 + 250 * (t / DROP);
            } else if (t < T_CARD) {
                sy = 0;
            } else if (t < T_CARD + WALK) {
                const p = (t - T_CARD) / WALK;
                sx = WALK_X * p;
                sy = WALK_Y * p;
            } else {
                sx = WALK_X;
                sy = WALK_Y;
            }
            // it fades once it is clear of the card and off the web
            so = 1 - Math.min(1, Math.max(0, (t - (T_CARD + WALK + 150)) / 300));
            sp.style.transform = 'translate(' + sx.toFixed(1) + 'px,' + sy.toFixed(1) + 'px)';
            sp.style.opacity = so.toFixed(2);

            // the web: radii first, then the spiral outward from the hub
            const pr = Math.min(1, Math.max(0, (t - DROP) / RADII));
            const ps = Math.min(1, Math.max(0, (t - DROP - RADII) / SPIRAL));
            web.style.setProperty('--radii', pr.toFixed(3));
            web.style.setProperty('--spiral', ps.toFixed(3));

            // the card: drops in, lands, swings
            if (t < T_CARD) {
                card.style.opacity = '0';
                card.style.transform = 'translate3d(0,-520px,0)';
            } else if (t < T_LAND) {
                const p = (t - T_CARD) / CARD_IN;
                card.style.opacity = '1';
                card.style.transform = 'translate3d(0,' + (-520 * (1 - p) * (1 - p)).toFixed(1) + 'px,0)';
            } else {
                const s = (t - T_LAND) / 1000;
                const deg = t - T_LAND <= SWING
                    ? AMP * Math.exp(-0.928 * s) * Math.cos((2 * Math.PI * s) / 1.1)
                    : 0;
                card.style.opacity = '1';
                card.style.transform = 'rotate(' + deg.toFixed(2) + 'deg)';
            }
        };

        // reduced motion: the calm version, everything already in place
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            web.style.setProperty('--radii', '1');
            web.style.setProperty('--spiral', '1');
            card.style.opacity = '1';
            card.style.transform = 'none';
            sp.style.opacity = '0';
            return;
        }

        let raf = 0;
        let start = 0;
        const hang = card.parentElement as HTMLElement | null;

        // ---- drag and throw -------------------------------------------------
        // the card is a mass on a strap. The strap is pinned at the web and
        // drawn from there to the clip on the card, so while the card is pulled
        // the strap bends and stretches, and when it is let go the strap pulls
        // the card back and it swings on it.
        const OMEGA0 = (2 * Math.PI) / 1.1;      // the measured 1.1s swing
        const ROPE = 460;                        // strap length, pin to clip
        const GRAV = OMEGA0 * OMEGA0 * ROPE;     // the gravity that gives that swing
        const DAMP = 2 * 0.928;                  // x0.6 per half cycle
        const GIVE = 900;                        // the strap's own stretch
        const GIVE_D = 9;
        const L0 = ROPE - GRAV / GIVE;           // hangs at exactly ROPE under its own weight
        const RMAX = ROPE * 1.35;                // how far the strap will go
        const ARM = 173;                         // clip to the card's centre
        const zoomOf = () => {
            let z = 1;
            let n: HTMLElement | null = card;
            while (n) {
                const zz = parseFloat(getComputedStyle(n).zoom || '1');
                if (zz && zz !== 1) z *= zz;
                n = n.parentElement;
            }
            return z;
        };
        let px = 0;                              // the clip, offset from where it hangs
        let py = 0;
        let vx = 0;
        let vy = 0;
        let mode: 'idle' | 'drag' | 'fly' = 'idle';
        let phys = 0;
        let last = 0;
        let k = 1;                               // zoom of the card's wrapper
        let ax0 = 0;                             // the pin, in the card's own pixels
        let restX = 0;                           // where the clip hangs, screen px
        let restY = 0;
        const ropePath = ropeRef.current;

        const paint = () => {
            // the card always leans along the strap
            const tilt = (-Math.atan2(px, ROPE + py) * 180) / Math.PI;
            card.style.transform =
                'translate3d(' + px.toFixed(1) + 'px,' + py.toFixed(1) + 'px,0) rotate(' + tilt.toFixed(2) + 'deg)';
            if (hang) hang.classList.toggle('is-live', mode !== 'idle');
            if (ropePath) {
                // the strap leaves the web hub and bends after the card
                const qx = ax0 + px;
                const qy = -10 + py;
                const mx = (ax0 + qx) / 2 + px * 0.11;
                const my = (-10 + qy) / 2 + Math.min(16, Math.abs(py) * 0.05);
                ropePath.setAttribute(
                    'd',
                    'M' + ax0 + ' -10 Q' + mx.toFixed(1) + ' ' + my.toFixed(1) + ' ' + qx.toFixed(1) + ' ' + qy.toFixed(1),
                );
            }
        };

        const physics = (now: number) => {
            const dt = Math.min(0.032, (now - last) / 1000) || 0.016;
            last = now;
            const n = 4;
            const h = dt / n;
            for (let i = 0; i < n; i++) {
                // gravity, and the damping that takes a sixth out of every swing
                vy += (GRAV - DAMP * vy) * h;
                vx += -DAMP * vx * h;
                px += vx * h;
                py += vy * h;
                // the strap: a spring that only pulls, so it never pushes the card
                let ry = ROPE + py;
                let r = Math.hypot(px, ry);
                if (r > L0) {
                    const over = r - L0;
                    const ux = px / r;
                    const uy = ry / r;
                    const vr = vx * ux + vy * uy;
                    const ar = -GIVE * over - GIVE_D * vr;
                    vx += ux * ar * h;
                    vy += uy * ar * h;
                }
                // and it will not go past its limit
                ry = ROPE + py;
                r = Math.hypot(px, ry);
                if (r > RMAX) {
                    const s = RMAX / r;
                    px *= s;
                    py = ry * s - ROPE;
                    const ux = px / RMAX;
                    const uy = (ROPE + py) / RMAX;
                    const vr = vx * ux + vy * uy;
                    if (vr > 0) {
                        vx -= ux * vr;
                        vy -= uy * vr;
                    }
                }
            }
            if (
                Math.abs(px) < 0.6 && Math.abs(py) < 0.8 &&
                Math.abs(vx) < 8 && Math.abs(vy) < 8
            ) {
                px = 0; py = 0; vx = 0; vy = 0;
                mode = 'idle';
                paint();
                return;
            }
            paint();
            phys = requestAnimationFrame(physics);
        };

        const throwIt = (tx: number, ty: number) => {
            mode = 'fly';
            vx = Math.max(-6000, Math.min(6000, tx));
            vy = Math.max(-6000, Math.min(6000, ty));
            cancelAnimationFrame(phys);
            last = performance.now();
            phys = requestAnimationFrame(physics);
        };

        let dragging = false;
        let grabX = 0;
        let grabY = 0;
        let dragPrevX = 0;
        let dragPrevY = 0;
        let dragT = 0;
        let velX = 0;
        let velY = 0;

        const onDown = (e: PointerEvent) => {
            if (e.pointerType === 'mouse' && e.button !== 0) return;
            cancelAnimationFrame(raf);
            cancelAnimationFrame(phys);
            const b = card.getBoundingClientRect();
            k = zoomOf();
            ax0 = card.offsetWidth / 2;
            // where the clip sits on screen right now, and where it hangs
            const clipX = b.left + b.width / 2;
            const clipY = b.top - 10 * k;
            restX = clipX - px * k;
            restY = clipY - py * k;
            grabX = e.clientX - (b.left + b.width / 2);
            grabY = e.clientY - (b.top + b.height / 2);
            dragPrevX = e.clientX;
            dragPrevY = e.clientY;
            dragT = performance.now();
            velX = 0;
            velY = 0;
            dragging = true;
            mode = 'drag';
            try { card.setPointerCapture(e.pointerId); } catch { /* ignore */ }
            paint();
            e.preventDefault();
        };

        const onMove = (e: PointerEvent) => {
            if (!dragging) return;
            const now = performance.now();
            const dt = Math.max(0.008, (now - dragT) / 1000);
            velX = (e.clientX - dragPrevX) / dt / k;
            velY = (e.clientY - dragPrevY) / dt / k;
            dragPrevX = e.clientX;
            dragPrevY = e.clientY;
            dragT = now;

            // the card's centre follows the hand; the strap then decides how far
            // it can actually be, and which way the card leans
            const cx = (e.clientX - grabX - restX) / k;
            const cy = (e.clientY - grabY - restY) / k;
            let th = Math.atan2(px, ROPE + py);
            let nx = px;
            let ny = py;
            for (let i = 0; i < 3; i++) {
                nx = cx - ARM * Math.sin(th);
                ny = cy - ARM * Math.cos(th);
                const r = Math.hypot(nx, ROPE + ny);
                if (r > RMAX) {
                    const s = RMAX / r;
                    nx *= s;
                    ny = (ROPE + ny) * s - ROPE;
                }
                th = Math.atan2(nx, ROPE + ny);
            }
            // and the card itself stays on the page
            let sx = restX + nx * k;
            let sy = restY + ny * k;
            sx = Math.max(130 * k + 4, Math.min(window.innerWidth - 130 * k - 4, sx));
            sy = Math.max(4 - 10 * k, Math.min(window.innerHeight - 356 * k - 4, sy));
            px = (sx - restX) / k;
            py = (sy - restY) / k;
            paint();
            e.preventDefault();
        };

        const onUp = (e: PointerEvent) => {
            if (!dragging) return;
            dragging = false;
            try { card.releasePointerCapture(e.pointerId); } catch { /* ignore */ }
            throwIt(velX, velY);
        };

        card.addEventListener('pointerdown', onDown);
        card.addEventListener('pointermove', onMove);
        card.addEventListener('pointerup', onUp);
        card.addEventListener('pointercancel', onUp);

        const loop = (now: number) => {
            if (!start) {
                // the sequence must not play behind the opening overlay
                if (document.querySelector('.zaid-intro:not(.is-out)')) {
                    raf = requestAnimationFrame(loop);
                    return;
                }
                start = now;
            }
            const t = now - start;
            apply(t);
            if (t < END + 150) raf = requestAnimationFrame(loop);
            else { px = 0; py = 0; vx = 0; vy = 0; mode = 'idle'; paint(); }
        };
        raf = requestAnimationFrame(loop);
        (window as any).__seekC = (ms: number) => { cancelAnimationFrame(raf); apply(ms); };
        (window as any).__throwC = (x: number, y: number) => throwIt(x, y);
        return () => {
            cancelAnimationFrame(raf);
            cancelAnimationFrame(phys);
            card.removeEventListener('pointerdown', onDown);
            card.removeEventListener('pointermove', onMove);
            card.removeEventListener('pointerup', onUp);
            card.removeEventListener('pointercancel', onUp);
        };
    }, []);

    return (
        <div className="zaid-hang">
            <span className="zaid-thread" aria-hidden="true" />
            <svg className="zaid-rope" aria-hidden="true">
                <path ref={ropeRef} />
            </svg>
            <div className="zaid-webwrap" ref={webRef} aria-hidden="true">
                {/* the web straddles the band edge: the same drawing twice, the
                    white copy clipped to the black band, the dark copy clipped
                    to the light page below it */}
                <span className="zaid-web-slot m w-dark" dangerouslySetInnerHTML={{ __html: WEB_MOBILE }} />
                <span className="zaid-web-slot m w-light" dangerouslySetInnerHTML={{ __html: WEB_MOBILE }} />
                <span className="zaid-web-slot d w-dark" dangerouslySetInnerHTML={{ __html: WEB_DESKTOP }} />
                <span className="zaid-web-slot d w-light" dangerouslySetInnerHTML={{ __html: WEB_DESKTOP }} />
            </div>
            <span className="zaid-spider" ref={spiderRef} aria-hidden="true">
                <svg viewBox="0 0 20 16" aria-hidden="true">
                    <ellipse cx="10" cy="10.4" rx="3.1" ry="3.9" fill="#F5F5F5" fillOpacity="0.92" />
                    <circle cx="10" cy="5.6" r="1.7" fill="#F5F5F5" fillOpacity="0.92" />
                    <path d="M7.2 8.4 L1.6 5.4 M7.2 9.6 L1.2 9.4 M7.2 10.8 L1.6 13.2 M7.2 11.8 L3.2 15.4 M12.8 8.4 L18.4 5.4 M12.8 9.6 L18.8 9.4 M12.8 10.8 L18.4 13.2 M12.8 11.8 L16.8 15.4"
                        stroke="#F5F5F5" strokeOpacity="0.8" strokeWidth="0.8" fill="none" strokeLinecap="round" />
                </svg>
            </span>
            <div className="zaid-card is-on" ref={cardRef}>
                <div className="zaid-card-body">
                    <div className="zaid-portrait">
                        <span className="zaid-card-back" aria-hidden="true">
                            <b>ZF</b>
                            <i />
                        </span>
                        <img src={portraitUrl} alt="Zaid" width={450} height={600} fetchPriority="high" draggable={false} onDragStart={(e) => e.preventDefault()} />
                        <span className="zaid-slot" aria-hidden="true" />
                        <span className="zaid-zf" aria-hidden="true">ZF</span>
                    </div>
                </div>
            </div>
        </div>
    );
}

function Cup() {
    return (
        <svg className="zaid-cup" viewBox="0 0 96 96" role="img" aria-label="A cup of tea">
            <g shapeRendering="crispEdges">
                {/* steam */}
                <rect className="zaid-st st1" x="30" y="8" width="3" height="12" fill="#0B0B0B" opacity="0.32" />
                <rect className="zaid-st st2" x="42" y="4" width="3" height="16" fill="#0B0B0B" opacity="0.32" />
                <rect className="zaid-st st3" x="54" y="8" width="3" height="12" fill="#0B0B0B" opacity="0.32" />
                {/* handle */}
                <rect x="66" y="38" width="5" height="4" fill="#0B0B0B" />
                <rect x="71" y="42" width="5" height="10" fill="#0B0B0B" />
                <rect x="66" y="52" width="5" height="4" fill="#0B0B0B" />
                {/* cup body */}
                <rect x="18" y="30" width="48" height="34" fill="#0B0B0B" />
                <rect x="22" y="34" width="40" height="26" fill="#F5F5F5" />
                {/* tea */}
                <rect x="22" y="40" width="40" height="7" fill="#DF2029" />
                {/* saucer */}
                <rect x="10" y="64" width="64" height="4" fill="#0B0B0B" />
                <rect x="18" y="68" width="48" height="4" fill="#0B0B0B" />
            </g>
        </svg>
    );
}

function Intro({ onFinish }: { onFinish: () => void }) {
    const [out, setOut] = useState(false);
    const [still, setStill] = useState(false);
    const skipRef = useRef<HTMLButtonElement | null>(null);

    useEffect(() => {
        setStill(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
        // no autofocus: the skip button stays reachable with Tab, and the page
        // no longer opens with a focus ring drawn round it
    }, []);

    // the scene runs for about 3.4s, then the panel lifts away: 3.9s in total
    useEffect(() => {
        // it closes on its own whether or not the visitor asked for less motion;
        // the calm version is the still panel, not a panel that waits for a click
        if (out) return;
        const t = window.setTimeout(() => setOut(true), still ? 2200 : 3400);
        return () => window.clearTimeout(t);
    }, [still, out]);

    useEffect(() => {
        if (!out) return;
        const t = window.setTimeout(onFinish, 540);
        return () => window.clearTimeout(t);
    }, [out, onFinish]);

    useEffect(() => {
        const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOut(true); };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, []);

    return (
        <div className={out ? 'zaid-intro is-out' : 'zaid-intro'} role="region" aria-label="Intro">
            <button ref={skipRef} type="button" className="zaid-skip" onClick={() => setOut(true)}>
                {still ? 'Continue' : 'Skip intro'}
            </button>
            <svg className="zaid-intro-mark" viewBox="0 0 64 64" role="img" aria-label="Headset">
                <g shapeRendering="crispEdges">
                    <rect x="24" y="8" width="16" height="4" fill="#F5F5F5" />
                    <rect x="16" y="12" width="32" height="4" fill="#F5F5F5" />
                    <rect x="10" y="16" width="10" height="4" fill="#F5F5F5" />
                    <rect x="44" y="16" width="10" height="4" fill="#F5F5F5" />
                    <rect x="6" y="20" width="8" height="18" fill="#F5F5F5" />
                    <rect x="50" y="20" width="8" height="18" fill="#F5F5F5" />
                    <rect x="8" y="24" width="3" height="10" fill="#0B0B0B" opacity="0.55" />
                    <rect x="52" y="24" width="3" height="10" fill="#0B0B0B" opacity="0.55" />
                    <rect x="10" y="38" width="4" height="4" fill="#F5F5F5" />
                    <rect x="14" y="42" width="10" height="4" fill="#F5F5F5" />
                    <rect x="24" y="42" width="5" height="5" fill="#DF2029" />
                </g>
            </svg>
            <p className="zaid-intro-word">ZF</p>
            <span className="zaid-intro-tick" aria-hidden="true" />
            <p className="zaid-intro-role">Web Developer</p>
        </div>
    );
}

export function App() {
    // the hero must play from the top even when the browser restores a scroll
    if (typeof window !== 'undefined') {
        if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    }
    useEffect(() => { window.scrollTo(0, 0); }, []);

    // the word LAUNCH reacts to the card: while the card is behind it, the part
    // of the word the card covers turns to paper, the rest stays red
    useEffect(() => {
        const launch = document.querySelector<HTMLElement>('.zaid-launch');
        const card = document.querySelector<HTMLElement>('.zaid-hang .zaid-card');
        if (!launch || !card) return;
        const pageEl = document.querySelector<HTMLElement>('.zaid-page');
        let raf = 0;
        const tick = () => {
            const c = card.getBoundingClientRect();
            const l = launch.getBoundingClientRect();
            const hit = c.left < l.right && c.right > l.left && c.top < l.bottom && c.bottom > l.top;
            if (hit) {
                // rects are visual px; the gradient is laid out in CSS px, so on a
                // zoomed wide window the scale has to come back out
                const k = pageEl && pageEl.offsetWidth ? pageEl.getBoundingClientRect().width / pageEl.offsetWidth : 1;
                const cut = Math.max(0, Math.min(l.width, (c.left - l.left) / k));
                launch.style.setProperty('--hit', cut.toFixed(1) + 'px');
                if (!launch.classList.contains('is-hit')) launch.classList.add('is-hit');
            } else if (launch.classList.contains('is-hit')) {
                launch.classList.remove('is-hit');
            }
            raf = requestAnimationFrame(tick);
        };
        // measure every frame only while the hero is on screen
        const hero = document.querySelector('.zaid-hero');
        const io = new IntersectionObserver((entries) => {
            const on = entries.some((en) => en.isIntersecting);
            cancelAnimationFrame(raf);
            if (on) raf = requestAnimationFrame(tick);
        });
        if (hero) io.observe(hero); else raf = requestAnimationFrame(tick);
        return () => { io.disconnect(); cancelAnimationFrame(raf); };
    }, []);
    // the band runs to the edges of the host page card: measure the page inset.
    // useLayoutEffect, so the zoom and the bleed are set before the first paint
    useLayoutEffect(() => {
        const page = document.querySelector<HTMLElement>('.zaid-page');
        if (!page) return;
        const host = page.closest('.file-card') as HTMLElement | null;
        const set = () => {
            // very wide windows: scale the whole design with the window, so a 2830px
            // viewport reads like the approved 1440 layout instead of a small column
            // floating in white. The zoom is applied on the host card in CSS.
            // never let the scaled stage grow taller than the window: the 16:10
            // stage is 800 tall at z = 1 and the deck under it is ~510 tall, so
            // the reserve is 520: cap the zoom by height as well as by width or
            // the stage's bottom, then the deck, land under the fold on a wide,
            // short screen (his 4224 x 2022)
            const byWidth = document.documentElement.clientWidth / 1440;
            const byHeight = (document.documentElement.clientHeight - 520) / 800;
            const z = Math.max(1, Math.min(byWidth, byHeight));
            if (host) host.style.setProperty('--z', String(z));
            const b = page.getBoundingClientRect();
            // rect values are in visual px once the card is zoomed; the band's
            // negative margins are in layout px, so divide the scale back out
            const k = page.offsetWidth ? b.width / page.offsetWidth : 1;
            page.style.setProperty('--bleed-t', Math.max(0, b.top) / k + 'px');
            page.style.setProperty('--bleed-l', Math.max(0, b.left) / k + 'px');
            page.style.setProperty('--bleed-r', Math.max(0, document.documentElement.clientWidth - b.right) / k + 'px');
        };
        set();
        window.addEventListener('resize', set);
        return () => window.removeEventListener('resize', set);
    }, []);

    // the contact block is not on the page until the person asks for it. Send
    // reveals it, and it sends nothing; the two Contact links reveal it too,
    // because they used to scroll to something that would no longer be there
    const [ctaOn, setCtaOn] = useState(false);
    const ctaRef = useRef<HTMLElement>(null);
    const revealCta = () => {
        setCtaOn(true);
        // the block is display:none until this state lands, so scroll to it
        // only once React has put it back into the layout
        requestAnimationFrame(() => requestAnimationFrame(() => {
            ctaRef.current?.scrollIntoView({ block: 'center' });
        }));
    };
    const [introOn, setIntroOn] = useState(true);
    const [introKey, setIntroKey] = useState(0);
    // one question per screen. nothing is sent: there is no provider, so the
    // last step says so plainly and the email under the form is the real route
    const [step, setStep] = useState(0);
    const [answers, setAnswers] = useState<Record<string, string>>({ help: '', goal: '', contact: '' });
    const [asked, setAsked] = useState(false);
    const stepNext = () => {
        if (step < QUESTIONS.length - 1) { setStep(step + 1); return; }
        setAsked(true);
        revealCta();
    };
    const stepBack = () => setStep((n) => Math.max(0, n - 1));

    // scroll reveal: elements fade and rise once, transform/opacity only
    useEffect(() => {
        const root = document.documentElement;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            root.classList.remove('zaid-motion');
            return;
        }
        root.classList.add('zaid-motion');
        const want = new URLSearchParams(window.location.search).get('motion');
        if (want === 'full') root.classList.add('zaid-force-motion');
        if (want === 'off') root.classList.add('zaid-force-still');
        const els = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-in)'));
        if (!('IntersectionObserver' in window)) {
            els.forEach((el) => el.classList.add('is-in'));
            return;
        }
        // the opening sequence starts when the hero is actually on screen,
        // not when the document loads behind the host's loading state
        const hero = document.querySelector('.zaid-hero');
        if (hero) {
            const heroIo = new IntersectionObserver((entries) => {
                entries.forEach((en) => {
                    if (en.isIntersecting) {
                        // the drop must not play behind the opening overlay
                        const introGone = () => {
                            if (!document.querySelector('.zaid-intro:not(.is-out)')) {
                                root.classList.add('zaid-live');
                                heroIo.disconnect();
                            } else {
                                window.setTimeout(introGone, 120);
                            }
                        };
                        introGone();
                    }
                });
            }, { threshold: 0.05 });
            heroIo.observe(hero);
        } else {
            root.classList.add('zaid-live');
        }

        const io = new IntersectionObserver((entries) => {
            entries.forEach((en) => {
                if (en.isIntersecting) {
                    en.target.classList.add('is-in');
                    io.unobserve(en.target);
                }
            });
        }, { rootMargin: '0px 0px -12% 0px', threshold: 0.12 });
        els.forEach((el) => io.observe(el));
        return () => io.disconnect();
    }, []);

    return (
        <FileCard>
            <div className="zaid-page" id="top">
                {introOn && <Intro key={introKey} onFinish={() => setIntroOn(false)} />}
                
                <main>
                <section className="zaid-hero">
                    <div className="zaid-band">
                        <div className="zaid-band-field" aria-hidden="true">
                            <svg className="zaid-wave" viewBox="0 0 1440 400" preserveAspectRatio="none" aria-hidden="true">
                                <path d="M0,276.7 L30,279.2 L60,281.5 L90,283.4 L120,285.1 L150,286.4 L180,287.3 L210,287.8 L240,288.0 L270,287.8 L300,287.1 L330,286.1 L360,284.8 L390,283.0 L420,281.0 L450,278.7 L480,276.1 L510,273.3 L540,270.4 L570,267.3 L600,264.1 L630,260.9 L660,257.7 L690,254.6 L720,251.6 L750,248.8 L780,246.1 L810,243.7 L840,241.6 L870,239.8 L900,238.3 L930,237.2 L960,236.4 L990,236.0 L1020,236.1 L1050,236.5 L1080,237.3 L1110,238.5 L1140,240.0 L1170,241.9 L1200,244.0 L1230,246.5 L1260,249.1 L1290,252.0 L1320,255.0 L1350,258.2 L1380,261.3 L1410,264.5 L1440,267.7" fill="none" stroke="#DF2029" strokeOpacity="0.75" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
                            </svg>
                            <span className="zaid-wave-dot" style={{ left: '20.83%', top: '71.75%' }} />
                            <span className="zaid-wave-dot" style={{ left: '47.92%', top: '63.65%' }} />
                            <span className="zaid-wave-dot" style={{ left: '70.14%', top: '59.00%' }} />
                        </div>
                        <div className="zaid-band-inner">
                            <header className="zaid-hdr">
                                <p className="zaid-brand">Zaid<span>Web Developer</span></p>
                                <nav className="zaid-nav" aria-label="Sections">
                                    <a href="#work">Work</a>
                                    <a href="#services">Services</a>
                                    <a href="#contact" onClick={(e) => { e.preventDefault(); revealCta(); }}>Contact</a>
                                </nav>
                            </header>
                        </div>
                    </div>

                    <div className="zaid-hero-body">
                        <div className="zaid-meta">
                            <p className="zaid-eyebrow">Web Developer</p>
                            <p className="zaid-metalabel">Portfolio 2026</p>
                        </div>
                        <h1>I build custom websites,<br />from the first idea to <em
                            className="zaid-launch"
                        >launch.</em></h1>
                        <div className="zaid-acts">
                            <a className="zaid-btn" href="#contact">Start a project</a>
                            <a className="zaid-btn zaid-ghost" href="#work">View work</a>
                        </div>
                    </div>

                    <CardC />

                    <nav className="zaid-index" aria-label="Section index">
                        <div className="zaid-index-links">
                            <a href="#work"><b>01</b> Work</a>
                            <a href="#services"><b>02</b> Services</a>
                            <a href="#profile"><b>03</b> Profile</a>
                            <a href="#contact"><b>04</b> Inquiry</a>
                        </div>
                        <span className="zaid-index-scroll" aria-hidden="true">Scroll</span>
                    </nav>
                </section>

                <section className="zaid-sec" id="work">
                    <p className="zaid-eyebrow" data-reveal>01 &mdash; Work</p>
                    <h2 data-reveal style={{ '--d': '70ms' } as React.CSSProperties}>Selected projects</h2>

                    <Projects />
                </section>

                <section className="zaid-sec" id="services">
                    <p className="zaid-eyebrow" data-reveal>02 &mdash; Services</p>
                    <h2 data-reveal style={{ '--d': '70ms' } as React.CSSProperties}>Packages</h2>
                    <div className="zaid-grid-packs">
                        {PACKAGES.map((k, idx) => (
                            <div className="zaid-pack" key={k.name} data-reveal style={{ '--d': `${idx * 90}ms` } as React.CSSProperties}>
                                <h3>{k.name}</h3>
                                <p className="zaid-pack-scope">{k.scope}</p>
                                <ul>{k.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
                                <a className="zaid-link" href="#contact">Request a quote</a>
                            </div>
                        ))}
                    </div>
                    <div className="zaid-packs-note" data-reveal>
                        <p>Visual identity design is an optional paid add-on: it can be added to a package or requested on its own, and it is never included automatically.</p>
                        <p>A large or unusual requirement, such as an online store or a custom system, is not assumed to be part of any package. It is assessed and scoped in a separate quote.</p>
                        <p>No fixed prices are published. The package names describe levels of service; the price follows the project details and its scope.</p>
                    </div>
                </section>

                <section className="zaid-sec" id="profile">
                    <p className="zaid-eyebrow" data-reveal>03 &mdash; Profile</p>
                    <h2 data-reveal style={{ '--d': '70ms' } as React.CSSProperties}>Skills &amp; professional profile</h2>
                    <div className="zaid-skills">
                        <div data-reveal style={{ '--d': '140ms' } as React.CSSProperties}>
                            <table className="zaid-tbl">
                                <thead><tr><th>Stated by Zaid</th></tr></thead>
                                <tbody>{CORE.map((s) => <tr key={s}><td>{s}</td></tr>)}</tbody>
                            </table>
                        </div>
                        <div data-reveal style={{ '--d': '230ms' } as React.CSSProperties}>
                            <table className="zaid-tbl">
                                <thead><tr><th>Evidenced in the projects</th></tr></thead>
                                <tbody>{EVIDENCED.map((s) => <tr key={s}><td>{s}</td></tr>)}</tbody>
                            </table>
                        </div>
                        <div className="zaid-side" data-reveal style={{ '--d': '320ms' } as React.CSSProperties}>
                            <p className="zaid-eyebrow">Links</p>
                            <a className="zaid-side-link" href="https://www.linkedin.com/in/zaid-fayek-646664327/" target="_blank" rel="noopener">LinkedIn &#8599;</a>
                            <a className="zaid-side-link" href="https://github.com/zaidfayek9" target="_blank" rel="noopener">GitHub &#8599;</a>
                        </div>
                    </div>
                </section>

                <section className="zaid-sec" id="contact">
                    <p className="zaid-eyebrow" data-reveal>04 &mdash; Inquiry</p>
                    <h2 data-reveal style={{ '--d': '70ms' } as React.CSSProperties}>Start a project</h2>
                    <div className="zaid-form" data-reveal style={{ '--d': '140ms' } as React.CSSProperties}>
                        {!asked && (
                            <div className="zaid-form-head">
                                <p className="zaid-stepnum">Step {Math.min(step + 1, QUESTIONS.length)} of {QUESTIONS.length}</p>
                                <div className="zaid-bars" aria-hidden="true">
                                    {QUESTIONS.map((qq, i) => <span key={qq.key} className={i <= step ? 'is-on' : undefined} />)}
                                </div>
                            </div>
                        )}
                        {asked ? (
                            <p className="zaid-note" id="zaid-send-note">Nothing is sent from this preview. The form goes live when a provider is chosen; the email below is the working route.</p>
                        ) : (
                            <>
                                <form onSubmit={(e) => { e.preventDefault(); stepNext(); }}>
                                    <label className="zaid-q" htmlFor="zaid-answer">{QUESTIONS[step].label}</label>
                                    <input
                                        id="zaid-answer"
                                        className="zaid-input"
                                        value={answers[QUESTIONS[step].key]}
                                        onChange={(e) => setAnswers({ ...answers, [QUESTIONS[step].key]: e.target.value })}
                                        placeholder={QUESTIONS[step].hint}
                                        autoComplete="off"
                                        aria-describedby="zaid-send-note"
                                    />
                                    <div className="zaid-form-actions">
                                        {step > 0 && <button type="button" className="zaid-back" onClick={stepBack}>Back</button>}
                                        <button type="submit" className="zaid-submit">Next</button>
                                    </div>
                                </form>
                                <p className="zaid-note" id="zaid-send-note">Nothing is sent from this preview. The form goes live when a provider is chosen; the email below is the working route.</p>
                            </>
                        )}
                    </div>
                    <p className="zaid-under-email" data-reveal style={{ '--d': '230ms' } as React.CSSProperties}>
                        <a className="zaid-mail" href="mailto:zaidfayek9@gmail.com">zaidfayek9@gmail.com</a>
                    </p>
                </section>

                <section ref={ctaRef} className={ctaOn ? 'zaid-cta is-revealed' : 'zaid-cta'}>
                    <div className="zaid-cta-row">
                        <Cup />
                    </div>
                </section>

                </main>

                <footer className="zaid-footer">
                    <div className="zaid-fgrid" data-reveal>
                        <div className="zaid-fid">
                            <span className="zaid-fdash" aria-hidden="true" />
                            <p className="zaid-fname">Zaid</p>
                            <p className="zaid-frole">Web Developer</p>
                        </div>
                        <nav className="zaid-fcols4" aria-label="Footer">
                            <ul className="zaid-fpairs">
                                <li>
                                    <span className="zaid-fp-label"><a href="#work">Work</a></span>
                                    <span className="zaid-fp-icon"><a href="https://www.linkedin.com/in/zaid-fayek-646664327/" target="_blank" rel="noopener" aria-label="LinkedIn">
                                <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                                    <rect x="1.5" y="1.5" width="21" height="21" rx="3.5" fill="#DF2029" />
                                    <circle cx="7.2" cy="7.4" r="1.7" fill="#F5F5F5" />
                                    <rect x="5.8" y="10" width="2.8" height="8" fill="#F5F5F5" />
                                    <path fill="#F5F5F5" d="M10.4 10h2.6v1.1c.5-.8 1.4-1.3 2.6-1.3 2.2 0 2.9 1.4 2.9 3.4V18h-2.7v-4.2c0-.9-.3-1.5-1.1-1.5-.9 0-1.6.6-1.6 1.7V18h-2.7z" />
                                </svg>
                            </a></span>
                                </li>
                                <li>
                                    <span className="zaid-fp-label"><a href="#services">Services</a></span>
                                    <span className="zaid-fp-icon"><a href="https://x.com/zaid_fayed9" target="_blank" rel="noopener" aria-label="X">
                                <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                                    <path fill="#DF2029" d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
                                </svg>
                            </a></span>
                                </li>
                                <li>
                                    <span className="zaid-fp-label"><a href="#contact" onClick={(e) => { e.preventDefault(); revealCta(); }}>Contact</a></span>
                                    <span className="zaid-fp-icon"><a href="https://github.com/zaidfayek9" target="_blank" rel="noopener" aria-label="GitHub">
                                <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                                    <path fill="#DF2029" d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                                </svg>
                            </a></span>
                                </li>
                                <li>
                                    <span className="zaid-fp-label"><button type="button" className="zaid-replay" onClick={() => { setIntroKey((k) => k + 1); setIntroOn(true); }}>Replay intro</button></span>
                                    <span className="zaid-fp-icon"><a className="zaid-fmark" href="https://mostaql.com/u/zaid_fayek" target="_blank" rel="noopener" aria-label="Mostaql">
                                <svg viewBox="0 0 414 122" aria-hidden="true" focusable="false">
                                    <g fill="#DF2029" transform="translate(0.059437, 0.195000)"><circle cx="123.491563" cy="12.573" r="12.573" /><circle cx="153.090563" cy="12.573" r="12.573" /><circle cx="196.606563" cy="37.67" r="12.573" /><circle cx="226.205563" cy="37.67" r="12.573" /><path d="M374.709563,42.623 C353.083563,42.623 335.491563,60.215 335.491563,81.841 C335.491563,84.257 335.722563,86.618 336.142563,88.915 C330.741563,88.916 324.037563,88.916 316.490563,88.917 L321.137563,58.675 C321.982563,53.136 318.177563,47.96 312.638563,47.114 C307.110563,46.291 301.923563,50.074 301.077563,55.613 L295.960563,88.92 C293.044563,88.92 290.080563,88.921 287.077563,88.921 L291.057563,63.174 C291.902563,57.635 288.097563,52.459 282.558563,51.613 C277.026563,50.79 271.843563,54.573 270.997563,60.112 L266.543563,88.924 C263.622563,88.924 260.707563,88.925 257.809563,88.925 L260.602563,70.621 C261.447563,65.082 257.641563,59.906 252.103563,59.06 C246.571563,58.237 241.388563,62.02 240.542563,67.559 L237.281563,88.928 C230.973563,88.929 224.968563,88.93 219.444563,88.931 L222.238563,70.621 C223.083563,65.082 219.277563,59.906 213.739563,59.06 C208.207563,58.237 203.024563,62.02 202.178563,67.559 L198.919563,88.918 L169.379563,88.918 C172.732563,83.35 174.665563,76.835 174.665563,69.876 C174.665563,49.46 158.056563,32.851 137.640563,32.851 C117.224563,32.851 100.615563,49.46 100.615563,69.876 C100.615563,76.836 102.548563,83.351 105.901563,88.918 L79.4215629,88.918 C79.8435629,86.534 80.0655629,84.072 80.0675629,81.531 C80.0685629,79.278 80.0675629,77.026 80.0665629,74.773 C80.0665629,74.764 80.0675629,74.756 80.0675629,74.748 L80.2625629,10.031 C80.2625629,4.493 75.7725629,0.002 70.2335629,0.002 C64.6945629,0.002 60.2045629,4.493 60.2045629,10.031 L60.2065629,17.446 L60.2065629,17.446 C60.2065629,17.504 60.2065629,17.561 60.2065629,17.619 L60.2215629,74.997 C60.2155629,77.163 60.2085629,79.346 60.2005629,81.568 C60.1515629,94.82 46.2775629,104.007 33.7985629,100.477 C24.7625629,97.92 18.8175629,89.3 19.6565629,79.97 C20.5195629,70.376 28.0635629,63.175 38.0915629,62.374 C45.1465629,61.81 49.3255629,57.65 48.8835629,51.63 C48.4505629,45.736 43.5125629,42.107 36.5525629,42.568 C19.0615629,43.726 4.67256288,56.212 0.96456288,73.103 C-2.83943712,90.435 4.81256288,107.882 20.3085629,116.289 C35.6835629,124.63 56.3755629,121.846 68.6935629,109.424 L346.880563,109.424 C353.991563,116.598 363.833563,121.061 374.709563,121.061 C396.333563,121.061 413.925563,103.469 413.925563,81.843 C413.925563,60.217 396.333563,42.623 374.709563,42.623 Z M137.638563,52.005 C147.491563,52.005 155.507563,60.02 155.507563,69.874 C155.507563,79.728 147.491563,87.743 137.638563,87.743 C127.785563,87.743 119.769563,79.728 119.769563,69.874 C119.770563,60.02 127.786563,52.005 137.638563,52.005 Z M374.709563,100.768 C364.272563,100.768 355.782563,92.278 355.782563,81.841 C355.782563,71.404 364.272563,62.914 374.709563,62.914 C385.144563,62.914 393.634563,71.404 393.634563,81.841 C393.634563,92.278 385.144563,100.768 374.709563,100.768 Z" /></g>
                                </svg>
                            </a></span>
                                </li>
                            </ul>
                        </nav>
                    </div>
                    <p className="zaid-flast">&copy; 2026 ZfCode</p>
                </footer>
            </div>
        </FileCard>
    );
}
