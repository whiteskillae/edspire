"use client";

/*
 * Process stepper, ported from floo.design (the "5 steps from the first call to launch" section).
 * Based on the Marquee portfolio by Andrii Boichuk.
 * © 2026 Andrii Boichuk · https://aboichuk.com · Code: MIT License, keep this notice
 * (https://aboichuk.com/privacy/#license) · ref ab-fbf82ebd
 */

import {
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";

export type ProcessStep = { title: string; description: string };

export type ProcessStepperProps = {
  /** Dark first part of the heading. */
  heading?: string;
  /** Muted second part of the heading. */
  headingMuted?: string;
  /** Up to five steps. The line drawings belong to the steps by position. */
  steps?: ProcessStep[];
  /** Scroll length of each step, in svh. The section is 100svh + (steps - 1) * stepLength tall. */
  stepLength?: number;
  /** Speed of the line drawing; 1 is the original pace. */
  drawSpeed?: number;
  className?: string;
};

export const PROCESS_STEPS: ProcessStep[] = [
  {
    title: "Meeting & briefing",
    description: "A first call to agree on the goal and what success looks like",
  },
  {
    title: "Design strategy",
    description:
      "Before any screens, we map the user journey and agree on the look with a moodboard",
  },
  {
    title: "Prototype in code",
    description:
      "Your key flows become a working prototype within days, ready to try on any device and share with your team before anything is final",
  },
  {
    title: "Production build",
    description:
      "The approved prototype becomes the real product, with responsive layouts, accessibility built in and every error handled, ready for real users",
  },
  {
    title: "Testing & launch",
    description: "We test every screen and state, then go live",
  },
];

type Kind = "l" | "w" | "W" | "h" | "o" | "z" | "d";
type Art = {
  p: [Kind, number, string][];
  t: [string, number, number, "start" | "middle"][];
  n: number;
};

const ART: Art[] = [
  {
    p: [
      ["z", 0, "M308 251.1l-284 0M308 251.1l284 0"],
      [
        "d",
        1,
        "M24 251.1l54.8-88.9M24 251.1l54.8 89M592 251.1l-54.8-85.1M592 251.1l-54.8 85.2M275.9 160.4l148.4 12.3M393.3 151.3l143.9 14.7M393.3 351l143.9-14.7M275.9 341.9l148.4-12.3",
      ],
      [
        "w",
        2,
        "M430.2 172.4l100.1-6l2.8 .5l2.4 1.8l1.7 4.5l0 154.9l-.5 3.3l-.7 1.4l-2.2 2.2l-2.7 .9l-101.5-6.1l-2.3-1l-1.9-2.2l-1.1-4.5l0-142.6l.7-3l.8-1.3l.9-1.2l2.2-1.4z",
      ],
      [
        "l",
        2,
        "M430.2 172.4l100.1-6l2.8 .5l2.4 1.8l1.7 4.5l0 154.9l-.5 3.3l-.7 1.4l-2.2 2.2l-2.7 .9l-4.4-.2l-93.3-5.6l-5-.6l-3-2.9l-1.1-4.5l0-142.6l.7-3l1.7-2.5l2.2-1.4l1.3-.2",
      ],
      [
        "l",
        3,
        "M454.6 251.1l.7 8l1 4.6l2.8 7.3l3.9 6.4l6.1 6.4l5.9 3.8l5.2 1.9l5.4 .9l6.8-.4l6.6-2.1l5-2.9l4.5-3.8l4.8-6l3-5.6l2.6-7.7l1.2-8.3l-.3-8.3l-1.3-6.5l-2.2-6.2l-4.8-8.1l-5.2-5.5l-6-4l-5.2-2.1l-6.8-1.1l-5.4 .4l-6.6 1.9l-6.1 3.5l-5.3 4.9l-4.4 6.1l-3.2 7l-2 7.6l-.7 7.9M460.8 251.1l.5 6.4l1.1 4.7l2.4 5.8l3.3 5l3 3.3l4.7 3.4l5.1 2.2l5.4 .8l5.4-.4l4-1.3l5-2.8l3.4-2.9l3.8-4.8l2.3-4.1l1.7-4.6l1.5-8.2l0-5l-1.5-8.1l-2.4-6l-3.4-5.3l-4.2-4.3l-4.9-3.1l-3.9-1.5l-5.5-.8l-4.1 .3l-6.5 2.1l-4.8 3.1l-4.1 4.2l-3.3 5.1l-1.9 4.3l-1.6 6.1l-.5 6.4",
      ],
      [
        "h",
        3,
        "M454.6 251.1l.7 8l1 4.6l2.8 7.3l3.9 6.4l6.1 6.4l5.9 3.8l5.2 1.9l5.4 .9l6.8-.4l6.6-2.1l5-2.9l4.5-3.8l4.8-6l3-5.6l2.6-7.7l1.2-8.3l-.3-8.3l-1.3-6.5l-2.2-6.2l-4.8-8.1l-5.2-5.5l-6-4l-5.2-2.1l-6.8-1.1l-5.4 .4l-6.6 1.9l-6.1 3.5l-5.3 4.9l-4.4 6.1l-3.2 7l-2 7.6l-.6 6.3zM460.8 251.1l.5 6.4l1.1 4.7l2.4 5.8l3.3 5l3 3.3l4.7 3.4l5.1 2.2l5.4 .8l5.4-.4l4-1.3l5-2.8l3.4-2.9l3.8-4.8l2.3-4.1l1.7-4.6l1.5-8.2l0-5l-1.5-8.1l-1.7-4.6l-3.2-5.5l-2.9-3.5l-4.6-3.7l-6.4-2.9l-4.1-.7l-4.1 0l-5.4 1.2l-5 2.5l-4.4 3.7l-2.9 3.4l-3.7 6.7l-1.9 6.1l-.8 6.3z",
      ],
      [
        "l",
        4,
        "M467 251.1l.7 6.4l1.4 4.5l4 6.5l5.6 4.5l3.9 1.5l4 .6l2.7-.2l4-1.1l4.9-2.9l2.1-2.1l2.8-3.7l1.4-2.8l1.6-4.6l.7-4.9l-.7-8.2l-2.3-6.1l-2.5-3.9l-3.1-3.2l-2.4-1.7l-3.8-1.7l-4-.8l-4.1 .3l-3.9 1.2l-3.7 2.1l-3.2 3l-2.6 3.7l-1.9 4.2l-1.5 6.2l-.1 3.2M473.2 251.1l1.1 6.3l2.9 5.3l4.5 3.5l3.9 1.1l2.7 0l2.6-.7l2.5-1.3l2.2-1.9l1.9-2.4l1.4-2.8l1.2-4.6l-.3-6.5l-.9-3.1l-1.4-2.7l-4.1-4.3l-5.1-2l-2.7 0l-2.6 .6l-4.8 2.9l-3.4 4.9l-1 3l-.6 4.7M479.5 251.1l.5 3.2l1.5 2.7l2.2 1.9l2.6 .8l2.6-.5l2.4-1.6l1.7-2.5l.7-3.1l-.2-3.3l-1.3-2.9l-2-2.1l-1.3-.7l-2.6-.4l-2.6 .8l-2.2 1.9l-1.5 2.7l-.5 3.1",
      ],
      [
        "h",
        4,
        "M473.2 251.1l1.1 6.3l2.9 5.3l4.5 3.5l3.9 1.1l2.7 0l2.6-.7l2.5-1.3l2.2-1.9l1.9-2.4l1.4-2.8l1.2-4.6l-.3-6.5l-.9-3.1l-1.4-2.7l-4.1-4.3l-5.1-2l-2.7 0l-2.6 .6l-4.8 2.9l-3.4 4.9l-1.5 6.1zM479.5 251.1l.5 3.2l1.5 2.7l2.2 1.9l2.6 .8l3.9-1.1l2-2.2l1.3-2.8l.2-3.3l-.7-3.1l-1.7-2.5l-2.4-1.7l-4-.2l-2.4 1.4l-1.9 2.3l-.9 3z",
      ],
      ["o", 4, "M484.5 251.1l.4 1.5l1 1l1.4 0l1-1l.4-1.5l-.4-1.5l-1-.9l-1.4 0l-1 .9z"],
      [
        "w",
        5,
        "M361.5 166.6l102.4-6.9l2.9 .5l1.3 .8l2 2.6l.9 3.4l0 167.2l-.5 3.5l-.8 1.6l-1 1.3l-2.5 1.7l-1.5 .3l-103.8-7l-2.4-1.2l-1.9-2.3l-1.1-4.8l0-153l1.5-4.7l.9-1.2l2.3-1.5z",
      ],
      [
        "l",
        5,
        "M361.5 166.6l102.4-6.9l2.9 .5l1.3 .8l2 2.6l.9 3.4l0 167.2l-.5 3.5l-.8 1.6l-2.2 2.3l-2.8 1l-103.8-7l-2.4-1.2l-1.9-2.3l-1.1-4.8l0-153l.8-3.3l1.6-2.6l1.1-.9l2.5-.9",
      ],
      [
        "l",
        6,
        "M403.4 211.2l43.6-1.4l1.3 .8l.7 1.6l0 79.3l-.4 1.7l-1.2 1l-42.3-1.2l-2.7-.4l-.9-1.2l-.3-76.5l.1-1.7l.8-1.5l1.3-.5M417 206.1l15.4-.5l1.2 .7l.3 1.6l-.2 5.3l-1.3 .8l-15.3 .4l-1.2-.6l-.3-1.7l.2-5.1l1.2-.9",
      ],
      ["h", 6, "M417 206.1l15.4-.5l1.2 .7l.3 1.6l-.2 5.3l-1.3 .8l-15.3 .4l-1.2-.6l-.3-1.7l.2-5.1z"],
      [
        "l",
        6,
        "M407.6 226.5l4.1 .1l.3 5l-.8 1.3l-4-.2l-.3-5l.7-1.2M415.6 229.6l26.6-.5M407.6 229.3l1.8 2.2l4-6M407.6 239.3l4.1 .1l.3 5.1l-.8 1.2l-4-.2l-.3-5l.7-1.2M415.6 242.4l18.3-.1M407.6 242l1.8 2.3l4-6M407.6 252l4.1 .2l.3 5.1l-.8 1.1l-4-.2l-.3-5l.7-1.2M415.6 255.3l26.6 0M407.6 254.8l1.8 2.3l4-6M407.6 264.8l4.1 .2l.3 5.1l-.8 1.1l-4-.2l-.3-5l.7-1.2M415.6 268.1l18.3 .2M407.6 277.6l4.1 .2l.3 5.1l-.8 1.1l-4-.2l-.3-5.1l.7-1.1M415.6 280.9l26.6 .6",
      ],
      [
        "w",
        7,
        "M281.9 159.9l104.1-8.1l1.6 .1l2.8 1.4l2 2.8l.9 3.7l0 181.6l-.5 3.8l-.7 1.7l-2.3 2.5l-1.4 .8l-6.1 0l-100.9-7.9l-2.5-1.3l-1.9-2.6l-1.1-5.2l0-164.9l.7-3.6l.8-1.5l.9-1.3l2.3-1.7z",
      ],
      [
        "l",
        7,
        "M281.9 159.9l104.1-8.1l1.6 .1l2.8 1.4l2 2.8l.9 3.7l0 181.6l-.5 3.8l-.7 1.7l-2.3 2.5l-1.4 .8l-6.1 0l-100.9-7.9l-2.5-1.3l-1.9-2.6l-1.1-5.2l0-164.9l.7-3.6l1.7-2.8l2.3-1.7l1.3-.3",
      ],
      [
        "l",
        8,
        "M306.4 225l30.1-.6l1.3 .7l1 1.2l.7 3.6l0 22.7l-1.2 3.3l-1.2 .9l-1.4 .3l-20.7-.1l-1.2 .5l-5.7 7.8l.4-8.2l-2.5-.2l-1.3-.6l-1-1.2l-.8-3.4l0-22l1.1-3.3l1.1-1l1.3-.4M308.5 234.6l24.4-.3M308.5 241.4l20.8-.1M308.5 248.2l14.2 0M329.3 262l28.5 .2l2.7 1l1.6 3.2l.1 19.4l-1.2 3.4l-1.2 1l-2.9 .3l-.7 .7l1.3 7.3l-6.5-7.9l-22.6-1.1l-1.3-.9l-1.4-3.1l-.1-18.8l1.1-3.4l1.2-1l1.4-.3",
      ],
      [
        "w",
        9,
        "M83.7 161.7l169.1-15.5l2.9 .2l2.5 1.9l1.7 3.3l.5 4.1l0 191.9l-.8 3.9l-.9 1.7l-2.3 2.3l-1.4 .5l-170.8-15.4l-2-.6l-1-.8l-2-4.2l-.4-3.5l0-161.6l1.2-5l2.7-2.9z",
      ],
      [
        "l",
        9,
        "M83.7 161.7l169.1-15.5l2.9 .2l2.5 1.9l1.7 3.3l.5 4.1l0 191.9l-.8 3.9l-1.9 3l-2.7 1.5l-2.9 0l-167.9-15.4l-2-.6l-1-.8l-2-4.2l-.4-3.5l0-161.6l1.2-5l1.7-2.2l2-1",
      ],
      ["h", 10, "M79.2 317.6l180.7 12.4l0 26l-180.7-16.5z"],
      ["l", 10, "M78.8 317.5l181.6 12.5"],
      [
        "h",
        11,
        "M83.7 162.3l170.8-15.4l2.7 1.2l1.1 1.3l1.4 3.6l.2 2l0 12.7l-.5 4.1l-1.8 3.5l-2.6 2l-1.4 .4l-170.6 10.8l-1.9-1.1l-.8-1.2l-1.1-4.7l.3-14.2l1.3-2.9l1.9-1.8z",
      ],
      [
        "l",
        11,
        "M78.8 189.5l181.6-11.6M85.1 171.2l.3 1.5l.9 .7l.9-.3l.6-1.3l0-1.7l-.6-1.2l-.9-.2l-.9 .9l-.3 1.6M90.1 170.8l.3 1.5l.8 .7l1-.3l.6-1.3l0-1.7l-.6-1.2l-1-.2l-.8 .9l-.3 1.6M95.1 170.4l.3 1.5l.9 .7l.9-.3l.7-1.4l0-1.6l-.7-1.2l-.9-.2l-.9 .9l-.3 1.6M89.3 181.6l-3.5 .3M87.2 179.4l-1.4 2.5l1.4 2.3M92.9 181.4l3.6-.3M95.1 178.8l1.4 2.3l-1.4 2.5M106 176.8l132-9.9l1.4 .2l1.1 1.2l.6 1.8l-.1 2.1l-.8 1.7l-1.2 1.1l-1.4 .2l-129.8 8.8l-2.2 .1l-1-.7l-.6-1.3l.1-3.5l.8-1.3l1.1-.5M85.8 195l162.6-9.4l2.9 0l1.3 .8l.8 1.7l.2 2l0 129.9l-.5 2l-1 1.3l-1.4 .4l-2.9-.1l-162.4-10.5l-1-.8l-.7-3.2l0-110.7l.3-1.7l.8-1.2l1-.5M161.8 190.6l0 127.5M148.5 334.4l.7 3.6l2 2.2l2.3-.1l1-1l.8-1.4l.4-3.7l-.4-1.8l-1.8-2.7l-1.1-.5l-2.3 .7l-.9 1.2l-.7 3.5M158.2 335.2l.7 3.6l2 2.2l1.2 .3l1.2-.4l1-1l.8-1.4l.4-3.7l-.4-1.8l-1.8-2.7l-1.2-.6l-2.3 .8l-.9 1.2l-.7 3.5M168 336l.8 3.6l2 2.3l1.3 .2l2.2-1.3l.8-1.5l.4-3.7l-.4-1.9l-1.8-2.7l-2.5-.5l-1.1 .7l-.9 1.2l-.8 3.6",
      ],
      [
        "l",
        12,
        "M128.6 273l.5 6.3l1.4 7.7l-.2 5.5l-.8 .4l-.2-1.1l-1.1-.2l-3.3 1.5l-3.2 .3l-3.9-1.1l-1-.7l-.1-1l3-3.9l.3-1.9l-.6-.4l-3.1 2.3M89.9 303.8l12.7-4.9l.2 5.3l1.1 3.5l1 1.2l7.4-6.1l2.9-.5l6.4 0l3.9-1.8l1.3-1.8l2.8-2.3l1.5-3.3l-1.8 4.6l-.6 11.5l.2 4.8M109.8 230.2l1.5-1.1l.6 .5l-.1 .9l-2.1 .1l-.5 2.5l1.1 3.5l2.2 1.6l-.5 .2l.9 9.2l-.4 6.2l-2.9 7l-.2-.6l-3.2 .1l-2-1.3l.7 .7M136.6 314.1l.9-1.8M153.9 283.2l.3-7l.7-2.6l.9-.1l.3 4.8l.6 .1l-1.3 3.3l-3.4 4.6l-7.1 2.4l-1.2 2.5l-4.9 18.2M126.1 219.4l.6 4.4l-.3 4.5l2.2 6.5l-1.7 2.5l-.1 1.3l-2.7 1.5l.5 1.1l1.4 .9l-1.1 5.6l-1.3 .6l-4.3-.6l-.8 5.1l.9 1.1l8.2 4l2.1 2.5l1.2 2.5l-.2-1l-1.2-1.9l1 1.8l1.3 5.2l2.1 27.4l.7-.2l1.8-2.3l1.2 3.1l1.7 2.2l-2.2-3.3M128.2 217.4l-.7-2.3l.9 3.1l.1 7.2l.8 5.2M102.7 219.7l0-1l-.3 .7l-1.3 5.3l.1 3.7l-.3-1.3l-.9 5.8l-3.3 9.4l.2 7.6l-.7 1.2M137.6 289.6l5.4-12.5l7.8-6.3l.8 .4l0 .7l0-1.1M115.4 230.1l.7-1.9l-2.5 1.5l-.2 .9l.5 .4l1.3-.7M103 217.4l3.1-5.2l2.2-2.1l2.5-1.5l2.6-.9l1.8-.1l3.8 .6l2.2 .9l3.6 2.8l-3-2.4M150.8 283.9l1.4-2.2l.3-4.1l-.9-.8l-2.6 0l0-1.1l1.4-1.3M115.8 273.9l-4.7-9.6l5.3 10.8l.9 1.1l.6-.1l1.7-10l.1-12M129.7 233l.5 3.7l-.4 1.5l.2 2.1l-3 10.6l1.2 7.3l.8 1M123.8 217.5l-1.4 3.8l-1.6 2.5M157.4 277.7l.6-5.5l1-.8l1 .4l-.3 1.6l-1.3 1.5M135.3 293.3l-1.4 2.2l.1-.8M84.4 303.9l1.5-12.5l3.1-17.7l1.9-8.1l2.3-5.4M96.1 301.2l3.4-19.8M115.4 244.5l1.9 1.6l-1-.6M143.3 283.1l2.6-.8l2.6 .5M102.8 298.8l4.4-2.3l3.5-3M95.3 253.2l-.8 4.2l.9 0l3.5-2l1.2-.2l1.4 .6l-.1-.4l2.2 2.9M124.9 225.2l-1 0l-2.2 1.2M120.3 296.8l3.9-.4l1.4-.6M126.9 230.1l1.4 3.3M112.1 229.2l.5 .5M112.1 231.4l.3 3.7M153.9 276.7l-1.3 0M114.6 287.9l-1.6 1.8M116.4 227.9l3.4-3M102.7 303.9l.7 2.4M131 301l1-2M109.7 261l2.1 5M156.3 273l.4-1.9l1-.1l.2 .4l0-.3M125.4 217.1l-1-2.2l.1 .8M127.2 214.3l-1.2-1.5l.8 .7M122.1 301.8l-.5-.4l-.3-1.9l6.2-1.5M130.3 285l-.5-2M140.2 283.9l.2-.8l-.3 .9M130.6 292.5l-1 .3l-1.4 1.3M118 256.6l.3-2.9M147.6 276.5l1.2-.1M103 311.8l1.7-1.9M112.2 241.6l-.1-1.4M143.6 291.7l-.9 3.2M109.8 304.5l-1.6 1.3M139.7 297.5l2.2 .4M119.3 247.4l-1.3-.7M221.8 235.5l2-4.6l.2 1.6l-.5-.7l.8-4.7l-.5-4.8l-1-1.9l-.1-3.7l.8-1.8l-1.5-3.2l-1.7-.8l-5.5 .4l-5.8-.5l-2.1-.7l-1.7-1.9l-1.8 4.9l.3 1.8l.4 .2l1.2-2.5M189.9 303.2l-5-9.6l-.7-3.1l4-22.1l1.6-4.8l1.7-2.9M171 271.1l2.1-4.6l-.3 1l5.4-1.3l1.1 .6l.1 1l-1.8 1.9l-3 1.1l-2.2 5.6M217 262l-.5 1.6l.6-1.8l2.9-2l.4 1.1l1 .6l4.7 5.4l.9-1.3l1.9-5.6l1.7-7.9l1-.3l1.9 .8l10.2 6.7M210.7 319.2l.5-32.2l.5-7.3l1.9-8.9l1.6-3.3l.4 0l.4-2.3M173.6 265.5l1.9-2.2l.9-2l-.9-.6l-4 2.3l.2-6.4l-.7-.7l-.9 1l-1.1 8.3l.2 .3l1.3-1l-1.1 2.9l.9 9.1l4.5 10.9l.6 3.2l-.9 .1l-.2 1.9l1.4 11.6l2.4 9.8l2.3 3.6M193 259.2l8.9-5.3l4.4-1.8l-.9 4.8l-.2 4.6l.6 .5l2.5-1.9l1.5 .2l0-1.7l.5 2.2l.8 1l2.1 8l.6 .4M229.4 234.7l-2.2 1.7l-.6 7.8l3 4.1l.8 3M221.7 257.3l2.4-3.4M233.1 224.5l.5-2.1l-.2 1l-.6 0l.1 1.5l-1.2 2.8l.2-.3l-1.7-1.2l-2.5 .2l-1 1.5l-.6 2.1M184 289.8l-1.5 .1l-.5-3.2l.6-9.2l-1.1-6.4l0 .9l-1 1.3l-.5-1.1l-6.2 1.2M181.4 272.6l.3-.5l-1.1-10.7l-1-.4l-1 .8l-.5 4.4M180.1 273.9l-3.9 2.3l-1.1 2.2l.8-.4l1.5 1l2.6 3.9M210.5 242.9l-1.9-.3l-1.2-2.2l1.6 .5l2.2-.1l.2-1.5l-1.3-.7l-3.9-.5l-.2 .7l1.1 1.5M220.4 237.4l-3 1.7l-5.5-3.1l-2.1-.7l-3.4-2.8l2.5-8.4M194.3 317.4l-.5-24.3l-.8-13.8M205.3 207.7l.8-3.8l6.4-4.1l4.1 .5l1.8-.3l7.2 2.4l3.6 2.3l4.3 7l-.1 4.8l.7 .6l-.5 5M223.9 240.8l1.3-6l1.7 2M222.5 243.8l-3.4 3.6l-3.8 1.9l-2.3 .6l-5.4-.4l-2.8-2.5l-1-2.9l-.7-6.9l-.1-9.9l.5-5.5l.3-1.3l.6-.2l1.9 .2l.9 .6M241.6 290.3l3.2 30.8M184.5 299.7l-.6 .9l1-1.1M206.5 248.6l.4 1.6l-.6 1.7M216.3 238.9l-.5-.3M204.7 263.9l.2-1.7l.1 .3l1-.3l.9-1M188.5 267.3l1-3M176.8 309.8l.8 2.9M226.9 245.3l-.6 4.8M175.6 290.9l.8 3.1l.9 .4l2.3-.4l1.1-.7l1.5-1.8l.2-1M184.6 292.6l.8 1.8M209 249.9l-.1 4.5l.5 3.8M230.7 232.6l.8-4.3M213 221.3l2.3 .1l3.1 1.4M182.9 301.6l-2 .7l-2-.1l-2.7-2l-.7 0M223.6 222.4l-.4-1.4M203.7 220.2l.2-4.7M174.3 293.3l1.6 .2M213.9 239l-1.4 .5l-.8-.4l.1 .6l-.2-.7M208.1 235.1l-2 .2l-2.9 1.5M170.8 278.3l-.2-1.1l.3 1.2M203.2 253.3l-2.2 1.2",
      ],
      [
        "o",
        12,
        "M123 230.2l.6 .9l.4-.3l0-1.3l-.8 0zM205.3 224.6l.1 .7l.5 .2l.6-.9l-.6-1l-.5 .3zM214.7 224.7l.6 .9l.7-.9l-.2-.7l-.5-.3l-.4 .3z",
      ],
    ],
    t: [
      ["Discover", 334.6, 135.3, "middle"],
      ["Workshop", 439.9, 135.3, "middle"],
      ["Goal", 515.4, 135.3, "middle"],
    ],
    n: 13,
  },
  {
    p: [
      ["z", 0, "M308 186.1l-284 0M308 186.1l284 0"],
      [
        "d",
        1,
        "M24 186.1l57-40.8M24 186.1l61 137.8M592 186.1l-59.7-59.6M592 186.1l-57 114.9M260.4 128.3l161.9 7.3M370.1 116.9l162.2 9.6M373.8 319.4l161.2-18.4M264.1 310.4l160.9-15.6",
      ],
      [
        "w",
        2,
        "M427.9 135.1l97.6-8.1l2.8 .5l2.3 1.8l.9 1.4l.9 3.2l.1 3.5l2.4 155.2l-1.1 4.8l-2.1 2.3l-1.3 .6l-2.8 .3l-93.8-5.3l-4.8-.6l-2.1-1.7l-1.5-2.7l-.5-3.1l-2.5-143.1l.6-4.7l1.6-2.5l2.1-1.5z",
      ],
      [
        "l",
        2,
        "M427.9 135.1l97.6-8.1l2.8 .5l2.3 1.8l.9 1.4l.9 3.2l.1 3.5l2.4 153.4l-.5 5.1l-.6 1.5l-2.1 2.3l-1.3 .6l-2.8 .3l-93.8-5.3l-4.8-.6l-2.1-1.7l-1.5-2.7l-.5-3.1l-2.5-144.7l1.3-4.5l1.9-2l2.3-.9",
      ],
      [
        "l",
        3,
        "M453 214.9l.5 6.5l1.8 7.8l3.1 7.2l4.1 6.3l4 4.3l5.7 4.1l6.3 2.6l6.6 .9l4-.3l3.9-.9l5.1-2.2l4.7-3.2l4.2-4.2l4.4-6.4l3.2-7.5l1.6-6.5l.7-6.8l-.7-10.2l-1.1-5l-3-7.7l-4.1-6.8l-5.2-5.5l-5.9-4l-5.2-2.1l-6.6-1l-5.3 .5l-6.4 2.1l-5.8 3.6l-5.1 5.1l-3.4 4.9l-3.8 8.5l-1.8 7.8l-.5 8.1M459 214.8l.9 8.1l1.9 6.1l2.9 5.6l2.7 3.6l3.1 3l4.7 3.2l3.8 1.5l5.3 .8l5.3-.5l3.9-1.3l4.8-2.9l3.3-3l2.8-3.6l3.6-7.2l1.4-4.8l.9-6.7l-.5-8.5l-1.1-4.9l-2.5-6.1l-3.4-5.4l-4.2-4.3l-4.8-3.1l-3.9-1.5l-5.3-.7l-5.3 .6l-5.1 2l-3.5 2.3l-4.1 4.1l-3.3 5l-2.5 5.8l-1.2 4.7l-.6 8.1",
      ],
      [
        "h",
        3,
        "M453 214.9l.5 6.5l1.8 7.8l3.1 7.2l4.1 6.3l4 4.3l5.7 4.1l6.3 2.6l6.6 .9l4-.3l3.9-.9l5.1-2.2l4.7-3.2l4.2-4.2l4.4-6.4l3.2-7.5l1.6-6.5l.7-6.8l-.7-10.2l-1.1-5l-3-7.7l-4.1-6.8l-5.2-5.5l-5.9-4l-5.2-2.1l-6.6-1l-5.3 .5l-6.4 2.1l-5.8 3.6l-4.2 4l-4.3 6l-3.3 7l-2.3 9.3l-.5 6.5zM459 214.8l.9 8.1l1.9 6.1l2.9 5.6l2.7 3.6l3.1 3l4.7 3.2l3.8 1.5l5.3 .8l5.3-.5l3.9-1.3l4.8-2.9l3.3-3l2.8-3.6l3.6-7.2l1.4-4.8l.9-6.7l-.5-8.5l-1.1-4.9l-2.5-6.1l-3.4-5.4l-4.2-4.3l-4.8-3.1l-3.9-1.5l-5.3-.7l-5.3 .6l-5.1 2l-3.5 2.3l-4.1 4.1l-3.3 5l-2.5 5.8l-1.2 4.7l-.6 6.5z",
      ],
      [
        "l",
        4,
        "M481 170.6l.3 1.5l.9 1l1.2 .4l1.2-.5l.9-1.1l.3-1.6l-.3-1.5l-.9-1.1l-1.3-.3l-1.2 .5l-.8 1.1l-.3 1.6M483.4 173.5l0 .9M483.6 184.8l.1 5.3M484.5 238.9l.1 5.2M461 214.8l4-.1M503.9 214.2l4.3 0M467.3 194.1l2.1 2.5M500.6 193l-2 2.8M468 235.3l2-2.6M501.3 235.5l-2.1-2.7M483.7 190.1l5.3 24.3l-4.5 24.5l-5.2-24.4l4.4-24.4",
      ],
      ["h", 4, "M483.7 190.1l5.3 24.3l-9.7 .1z"],
      ["l", 4, "M482.7 214.5l.4 1.2l1 .5l1-.5l.4-1.2l-.4-1.3l-1-.5l-1 .6l-.4 1.2"],
      [
        "w",
        5,
        "M352.4 131.6l97.9-8.9l2.9 .5l2.3 1.9l.9 1.5l1 5.3l2.8 168.6l-.4 3.6l-.7 1.6l-2.1 2.4l-1.3 .6l-2.8 .3l-97.8-6.6l-2.3-1.2l-1.8-2.3l-1.2-4.9l-2.8-154.5l.1-1.7l1.1-3l.9-1.3l2.1-1.6z",
      ],
      [
        "l",
        5,
        "M352.4 131.6l97.9-8.9l2.9 .5l2.3 1.9l.9 1.5l1 5.3l2.8 164.8l-.4 7.4l-1.6 2.9l-1.2 1.1l-1.3 .6l-2.8 .3l-97.8-6.6l-2.3-1.2l-1.8-2.3l-1.2-4.9l-2.8-154.5l.1-1.7l1.1-3l1.9-2.2l2.3-1",
      ],
      [
        "l",
        6,
        "M387.7 176.4l30.4-1.5l.8 1.2l.8 46.7l0 3.6l-.6 1.3l-30.4 .1l-.7-1.2l-.1-1.7l-.8-45.5l0-1.7l.6-1.3M387.1 176.4l32.7 51.3M418.8 174.9l-30.8 52.9",
      ],
      ["h", 6, "M423.5 174.7l18.1-.9l1.1 .9l.5 22.1l-.5 1.7l-2.7 .4l-16.7 .2l-.5-1.6l-.3-21.8z"],
      [
        "l",
        6,
        "M423.5 174.7l18.1-.9l1.1 .9l.5 22.1l-.5 1.7l-2.7 .4l-16.7 .2l-.5-1.6l-.3-21.8l1-1M423.6 203.1l19.3-.3l.4 1.7l.4 21.9l-.7 1.2l-19.4-.1l-.7-21.3l0-1.8l.7-1.3M422.9 203.1l20.8 24.5M443.3 202.6l-20 25.1",
      ],
      [
        "w",
        7,
        "M266 127.7l97.2-10.1l2.8 .5l1.3 .9l2 2.8l1 5.8l3.3 182l-1.1 5.6l-2.1 2.6l-1.3 .7l-4.3 .2l-94.5-7.7l-2.4-.6l-1.1-.8l-1.8-2.6l-1-3.4l-.2-5.4l-3.2-160.2l.6-5.4l1.5-2.9l2.1-1.7z",
      ],
      [
        "l",
        7,
        "M266 127.7l97.2-10.1l2.8 .5l1.3 .9l2 2.8l1 5.8l3.3 182l-1.1 5.6l-2.1 2.6l-2.7 1l-2.9-.1l-94.5-7.7l-2.4-.6l-1.1-.8l-1.8-2.6l-1-3.4l-.2-5.4l-3.2-162l.6-3.6l1.5-2.9l2.1-1.7l1.2-.3",
      ],
      [
        "l",
        8,
        "M283.8 166.4l60.4-3.8l1.4 .1l2.4 1.9l1.3 3.4l.2 3.9l1.9 101.2l-.1 2l-1.1 3.4l-2.4 2l-60.5-2.6l-2.5-.4l-2.1-1.9l-1.2-3.3l-.1-1.9l-1.9-96.4l.4-3.6l.7-1.6l2-2.1l1.2-.3",
      ],
      [
        "w",
        9,
        "M85.4 144.9l155.3-16.4l4.1 .1l2.4 1.9l1.6 3.3l.6 4.2l3.9 194l-.2 4.2l-1.2 3.6l-2.2 2.3l-1.3 .5l-156.5-17.9l-2.9-.4l-1.8-1.3l-1.9-4.2l-.5-3.5l-3.6-158.7l.4-7l1.2-2.8l1.7-1.6z",
      ],
      [
        "l",
        9,
        "M85.4 144.9l155.3-16.4l4.1 .1l2.4 1.9l1.6 3.3l.6 4.2l3.8 187.5l-.1 10.7l-1.2 3.6l-1 1.3l-1.2 1l-2.6 .6l-155.2-18l-2.9-.4l-1.8-1.3l-1.9-4.2l-.5-3.5l-3.6-158.7l.1-5.3l.8-3.2l1.5-2.3l1.8-.9",
      ],
      ["h", 10, "M84.8 301.3l167.7 14.8l.5 26.5l-167.7-19.3z"],
      ["l", 10, "M84.5 301.3l168.5 14.9"],
      [
        "l",
        14,
        "M96.1 246.9l6.2-18.2l1.9-4l1.6-1.9l1-.2l1.8 1.7l6.1 12.9l1.6 2.3l1 .5l1-.3l.9-1l1.8-4.4l5.8-21.6l2.2-4l1-.3l1.1 .5l1.7 2.3l7.2 14.5l2 1.7l1-.2l1.9-1.9l2.1-4.3l5.9-16.1l2.2-4.3l4.8-5l9.9-5.3M118.1 239.9l6.1 15.2l3 5.4l1.7 2l2.1 .9l2-.2l8.1-3.7l3.2-.3l2.1 1l3 2.6l9.1 11.3",
      ],
    ],
    t: [
      ["Curriculum", 315.3, 100.9, "middle"],
      ["Moodboard", 413.6, 100.9, "middle"],
      ["Direction", 496.6, 100.9, "middle"],
    ],
    n: 15,
  },
  {
    p: [
      ["z", 0, "M308 178.4l-284 0M308 178.4l284 0"],
      ["d", 1, "M592 178.4l-63.8-56.6M592 178.4l-84.7 169.9"],
      [
        "w",
        2,
        "M296.2 243.9l198.3 98.1l4.1 2.9l2.1 3.4l-.4 3.5l-2.8 3l-127.2 84.2l-5.6 2.5l-6.9 .8l-6.9-.8l-5.9-2.5l-198.4-123.5l-2.7-2.6l-.4-3.2l2-3.1l3.8-2.6l127.5-60.1l4.5-1.5l5.3-.5l5.2 .5l4.4 1.5z",
      ],
      [
        "h",
        2,
        "M296.2 243.9l198.3 98.1l4.1 2.9l2.1 3.4l-.4 3.5l-2.8 3l-127.2 84.2l-5.6 2.5l-6.9 .8l-6.9-.8l-5.9-2.5l-198.4-123.5l-2.7-2.6l-.4-3.2l2-3.1l3.8-2.6l127.5-60.1l4.5-1.5l5.3-.5l5.2 .5l4.4 1.5z",
      ],
      [
        "l",
        2,
        "M296.2 243.9l198.3 98.1l2.9 1.8l2.1 2.2l1.2 2.3l0 2.4l-1.1 2.2l-2.1 1.9l-127.2 84.2l-3.6 1.8l-4.2 1.1l-4.7 .4l-4.6-.4l-4.4-1.1l-3.8-1.8l-198.4-123.5l-2-1.7l-1.1-1.9l0-2.2l1.1-2.1l4.7-3.6l127.5-60.1l2.9-1.1l6.9-.9l6.8 .9l2.8 1.1M143 304.8l.5 7.1M501.4 343.4l-.7 7.3",
      ],
      [
        "w",
        4,
        "M291.8 166.7l214.7 93.7l2.8 1.7l1.4 2l-.2 2.1l-1.8 1.7l-140.5 83.1l-3.8 1.5l-4.6 .5l-4.6-.5l-4-1.5l-214.8-119l-1.7-1.6l-.3-1.8l1.3-1.8l2.6-1.6l140.8-58.5l6.4-1.1l3.5 .3l2.8 .8z",
      ],
      [
        "l",
        4,
        "M291.8 166.7l214.7 93.7l2.8 1.7l1.4 2l-.2 2.1l-1.8 1.7l-140.5 83.1l-3.8 1.5l-4.6 .5l-4.6-.5l-4-1.5l-214.8-119l-1.7-1.6l-.3-1.8l1.3-1.8l2.6-1.6l140.8-58.5l6.4-1.1l3.5 .3l2.8 .8",
      ],
      [
        "w",
        6,
        "M291.1 105.6l221.5 86.2l2.9 1.6l1.4 1.9l-.2 1.8l-1.8 1.6l-144.9 77.2l-3.9 1.4l-4.7 .4l-4.8-.4l-4.1-1.4l-221.6-110.3l-1.8-1.5l-.2-1.6l1.3-1.7l2.7-1.4l145.1-53.8l6.7-1l6.4 1z",
      ],
      [
        "l",
        6,
        "M291.1 105.6l221.5 86.2l2.9 1.6l1.4 1.9l-.2 1.8l-1.8 1.6l-144.9 77.2l-3.9 1.4l-4.7 .4l-4.8-.4l-4.1-1.4l-221.6-110.3l-1.8-1.5l-.2-1.6l1.3-1.7l2.7-1.4l145.1-53.8l6.7-1l6.4 1",
      ],
      [
        "w",
        8,
        "M290.4 41.1l228.6 77.6l3 1.4l1.6 1.7l-.2 1.7l-1.9 1.5l-149.5 70.1l-4.1 1.2l-4.9 .5l-4.9-.5l-4.3-1.2l-228.8-100.1l-1.8-1.3l-.3-1.5l1.5-1.5l2.8-1.3l149.7-48.3l6.8-.9l6.7 .9z",
      ],
      [
        "l",
        8,
        "M290.4 41.1l228.6 77.6l3 1.4l1.6 1.7l-.2 1.7l-1.9 1.5l-149.5 70.1l-4.1 1.2l-4.9 .5l-4.9-.5l-4.3-1.2l-228.8-100.1l-1.8-1.3l-.3-1.5l1.5-1.5l2.8-1.3l149.7-48.3l6.8-.9l6.7 .9",
      ],
    ],
    t: [
      ["Camera & Light", 44.6, 232.6, "start"],
      ["Editing & VFX", 39, 166.5, "start"],
      ["Storyboards", 48, 96.2, "start"],
    ],
    n: 10,
  },
  {
    p: [
      ["z", 0, "M308 245l-284 0M308 245l284 0"],
      ["d", 1, "M24 245l28.7-129.1M24 245l35.5 18.6M592 245l-28.7-81.4M592 245l-51.5 104.2"],
      [
        "w",
        2,
        "M58.8 116.1l32.8 1l2.5 .9l2.2 2.3l1.6 3.6l.7 4.1l5.4 131.6l-.3 4l-1.2 3.1l-2 2l-2.4 .5l-32.6-4.7l-2.3-1.1l-2.1-2.5l-1.5-3.5l-.6-3.9l-5.8-127.3l.2-3.9l1.2-3.3l1.9-2.2l2.3-.7z",
      ],
      [
        "l",
        2,
        "M58.8 116.1l32.8 1l2 .6l1.9 1.5l1.6 2.4l1 3.1l.5 3.3l5.4 131.6l-.1 3.2l-.8 2.8l-1.4 2.1l-1.7 1.2l-1.9 .3l-32.6-4.7l-1.9-.8l-1.7-1.7l-1.5-2.4l-1-2.9l-6.2-130.5l.1-3.2l.7-2.8l1.3-2.3l1.6-1.4l1.9-.4",
      ],
      [
        "w",
        4,
        "M113.6 147.7l91.2 4.9l2.3 .8l2 2l1.3 3l.6 3.5l3.6 115.2l-.4 3.3l-1.1 2.7l-1.9 1.6l-2.2 .4l-90.4-13l-2-.9l-1.7-2l-1.2-2.8l-.5-3.2l-4.4-107.4l.2-3.1l1-2.7l1.6-1.7l2-.6z",
      ],
      [
        "l",
        4,
        "M113.6 147.7l91.2 4.9l2.3 .8l2 2l1.3 3l.6 3.5l3.6 115.2l-.4 3.3l-1.1 2.7l-1.9 1.6l-2.2 .4l-90.4-13l-2-.9l-1.7-2l-1.2-2.8l-.5-3.2l-4.4-107.4l.2-3.1l1-2.7l1.6-1.7l2-.6",
      ],
      [
        "w",
        6,
        "M225.4 160.1l87.7 5l2.6 .9l2.3 2.2l1.5 3.2l.6 3.7l2.5 116.9l-.5 3.5l-1.4 2.8l-2.1 1.8l-2.5 .3l-86.9-12.4l-2.3-1l-2-2.2l-1.3-3.1l-.6-3.4l-3.3-109.5l.3-3.4l1.2-2.9l1.9-1.8l2.3-.6z",
      ],
      [
        "l",
        6,
        "M225.4 160.1l87.7 5l2.6 .9l2.3 2.2l1.5 3.2l.6 3.7l2.5 116.9l-.5 3.5l-1.4 2.8l-2.1 1.8l-2.5 .3l-86.9-12.4l-2.3-1l-2-2.2l-1.3-3.1l-.6-3.4l-3.3-109.5l.3-3.4l1.2-2.9l1.9-1.8l2.3-.6",
      ],
      [
        "w",
        8,
        "M359 153.7l197.8 9.5l2.4 .8l1.9 1.8l1.1 2.6l.1 3.1l-20.8 169.7l-.9 3l-1.7 2.4l-2.3 1.4l-2.6 .2l-196.5-30l-1.9-.8l-1.5-1.8l-.8-2.5l0-2.8l19.6-149.9l.7-2.6l1.4-2.3l1.9-1.4l2.1-.4z",
      ],
      [
        "l",
        8,
        "M359 153.7l197.8 9.5l2.4 .8l1.9 1.8l1.1 2.6l.1 3.1l-20.8 169.7l-.9 3l-1.7 2.4l-2.3 1.4l-2.6 .2l-196.5-30l-1.9-.8l-1.5-1.8l-.8-2.5l0-2.8l19.6-149.9l.7-2.6l1.4-2.3l1.9-1.4l2.1-.4",
      ],
      [
        "h",
        8,
        "M361.8 163.8l189.4 10.5l1.2 1.8l0 1.2l-19.2 156.1l-1.1 2.2l-1.9 .6l-188-27.7l-1-1.7l0-1.1l18.2-139.2l.9-2l1.5-.7z",
      ],
    ],
    t: [
      ["Hands-on", 269.7, 143.8, "middle"],
      ["Feedback", 159.6, 131.5, "middle"],
      ["Projects", 75.4, 99.9, "middle"],
    ],
    n: 10,
  },
  {
    p: [
      ["z", 0, "M308 264.3l-284 0M308 264.3l284 0"],
      ["d", 1, "M24 264.3l29.7 75M592 264.3l-13-98.1M592 264.3l-27.6 9.3M279.1 185.1l195.7-27.3M379.4 313.8l185-40.2"],
      [
        "w",
        2,
        "M481.8 158.4l89.7 7.2l2.8 .8l2.3 1.6l1.3 2.4l.2 2.6l-12.9 94.3l-.8 2.3l-1.9 1.9l-2.5 1.1l-2.8 .1l-86.2-9.9l-2.5-.8l-2.1-1.6l-1.3-2.1l-.2-2.4l9.2-91.5l.8-2.5l1.7-2l2.5-1.2l2.7-.3z",
      ],
      [
        "l",
        2,
        "M481.8 158.4l89.7 7.2l2.8 .8l2.3 1.6l1.3 2.4l.2 2.6l-12.9 94.3l-.8 2.3l-1.9 1.9l-2.5 1.1l-2.8 .1l-86.2-9.9l-2.5-.8l-2.1-1.6l-1.3-2.1l-.2-2.4l9.2-91.5l.8-2.5l1.7-2l2.5-1.2l2.7-.3",
      ],
      ["h", 3, "M496.8 227.8l9 .9l-2.2 19.8l-9-1zM513.8 221.2l9.2 1l-3.4 28.1l-9-1zM531.3 213.7l9.3 .9l-4.7 37.5l-9.2-1z"],
      [
        "l",
        3,
        "M493 178.2l-7.3 68.4l65.6 7.2M495.5 212l17.7-12.2l9.4 8.3l25.6-20.3M540.9 187.2l7.3 .6l-.8 6.6",
      ],
      [
        "w",
        4,
        "M386.8 171.2l91.5 8l2.9 .8l2.3 1.7l1.5 2.5l.3 2.8l-10.5 98.7l-.8 2.4l-1.8 2l-2.6 1.1l-2.8 .1l-87.8-11l-2.7-.8l-2.1-1.6l-1.4-2.3l-.3-2.5l6.6-95.7l.7-2.6l1.7-2.1l2.5-1.3l2.8-.2z",
      ],
      [
        "l",
        4,
        "M386.8 171.2l91.5 8l2.9 .8l2.3 1.7l1.5 2.5l.3 2.8l-10.5 98.7l-.8 2.4l-1.8 2l-2.6 1.1l-2.8 .1l-87.8-11l-2.7-.8l-2.1-1.6l-1.4-2.3l-.3-2.5l6.6-95.7l.7-2.6l1.7-2.1l2.5-1.3l2.8-.2",
      ],
      [
        "w",
        6,
        "M286.4 185.9l93.7 8.9l2.9 .9l2.5 1.9l1.5 2.6l.4 2.9l-7.5 103.8l-.8 2.5l-1.8 2l-2.5 1.2l-2.9 .1l-89.8-12.2l-2.7-.9l-2.2-1.8l-1.4-2.4l-.5-2.6l3.5-100.4l.7-2.7l1.7-2.2l2.4-1.4l2.8-.2z",
      ],
      [
        "l",
        6,
        "M286.4 185.9l93.7 8.9l2.9 .9l2.5 1.9l1.5 2.6l.4 2.9l-7.5 103.8l-.8 2.5l-1.8 2l-2.5 1.2l-2.9 .1l-89.8-12.2l-2.7-.9l-2.2-1.8l-1.4-2.4l-.5-2.6l3.5-100.4l.7-2.7l1.7-2.2l2.4-1.4l2.8-.2",
      ],
      [
        "h",
        7,
        "M302 280.7l51.5 6.7l2.6 1.3l.9 2.6l-.3 1.3l-.9 1l-2.7 .7l-51.5-6.8l-2.5-1.3l-.9-2.5l.3-1.3l.9-1l2.6-.7z",
      ],
      [
        "w",
        8,
        "M101.8 315.9l125.3 19l14.4 11.8l-14.3 21.1l-28.9 6.3l-135-22.7l-9.6-12.1l21-18.5z",
      ],
      [
        "l",
        8,
        "M101.8 315.9l125.3 19l14.4 11.8l-14.3 21.1l-28.9 6.3l-135-22.7l-9.6-12.1l21-18.5l27.1-4.9",
      ],
    ],
    t: [
      ["Review", 333.5, 169.1, "middle"],
      ["Export", 437, 154.5, "middle"],
      ["Portfolio", 532.5, 141.8, "middle"],
    ],
    n: 12,
  },
];

const EASE = "cubic-bezier(.22,1,.36,1)";
const HOVER = "cubic-bezier(.4,0,.2,1)";
const MOTION = { lag: 0.82, smooth: 90, neck: 120 };
const TICK = { rest: 14, peak: 34, reach: 90, w: 1 };
const PAD = 8;
const Y = 26;
const FLIP_MS = 760;
const SVGNS = "http://www.w3.org/2000/svg";
const TICK_CLS = "stroke-border [&.is-past]:stroke-foreground/70";
const clamp = (t: number, a = 0, b = 1) => Math.min(b, Math.max(a, t));
const ease3 = (t: number) => t * t * (3 - 2 * t);
const CLS: Record<Kind, string> = {
  l: "ps-l",
  z: "ps-z",
  d: "ps-d",
  w: "ps-w fill-background",
  W: "ps-w fill-background",
  h: "ps-h",
  o: "ps-o fill-current",
};

const CSS = `
.ps-root{--ps-ease:${EASE}}
.ps-art{position:absolute;inset:0;width:100%;height:100%;overflow:visible;fill:none;stroke:currentColor;stroke-linecap:round;stroke-linejoin:round;opacity:0;transition:opacity .2s var(--ps-ease)}
.ps-art[data-s=on]{opacity:1;transition:opacity .3s var(--ps-ease) 80ms}
.ps-art .ps-l,.ps-art .ps-z{stroke-width:1.15;stroke-dasharray:1 1;stroke-dashoffset:1}
.ps-art .ps-z{stroke-width:.75}
.ps-art .ps-w,.ps-art .ps-h,.ps-art .ps-o{stroke:none;opacity:0}
.ps-art .ps-d{stroke-width:.75;stroke-dasharray:1.5 3.5;opacity:0}
.ps-art .ps-t{stroke:none;font:400 12px/1.2 ui-monospace,monospace;letter-spacing:.02em;opacity:0}
.ps-art:is([data-s=on],[data-s=out]) .ps-l{animation:ps-draw calc(1.1s / var(--ps-k)) var(--ps-ease) calc(var(--g) * 55ms / var(--ps-k)) forwards}
.ps-art:is([data-s=on],[data-s=out]) .ps-z{animation:ps-draw calc(.9s / var(--ps-k)) var(--ps-ease) forwards}
.ps-art:is([data-s=on],[data-s=out]) :is(.ps-w){animation:ps-fade calc(.3s / var(--ps-k)) ease calc(var(--g) * 55ms / var(--ps-k)) forwards}
.ps-art:is([data-s=on],[data-s=out]) :is(.ps-h,.ps-o){animation:ps-fade calc(.6s / var(--ps-k)) ease calc((var(--g) * 55ms + 450ms) / var(--ps-k)) forwards}
.ps-art:is([data-s=on],[data-s=out]) .ps-d{animation:ps-fade calc(.8s / var(--ps-k)) ease calc(300ms / var(--ps-k)) forwards}
.ps-art:is([data-s=on],[data-s=out]) .ps-t{animation:ps-fade .5s ease calc((var(--n) * 55ms + 500ms + var(--i) * 90ms) / var(--ps-k)) forwards}
@keyframes ps-draw{to{stroke-dashoffset:0}}
@keyframes ps-fade{to{opacity:1}}
.ps-text{opacity:0;transition:opacity .16s var(--ps-ease)}
.ps-text[data-on=true]{opacity:1;transition:opacity .24s var(--ps-ease)}
.ps-text[data-on=true] .ps-w8{animation:ps-word .64s var(--ps-ease) calc(var(--w) * 36ms + 60ms) backwards}
@keyframes ps-word{0%{opacity:0;-webkit-text-fill-color:transparent;text-shadow:0 0 12px currentColor}to{opacity:1;-webkit-text-fill-color:transparent;text-shadow:0 0 0 currentColor}}
.ps-pill.is-swap .ps-name:not(.ps-old),.ps-pill.is-swap .ps-num{animation:ps-sharpen .42s var(--ps-ease) backwards}
.ps-old{opacity:0}
.ps-old.is-out{animation:ps-out .24s var(--ps-ease) both}
@keyframes ps-out{from{opacity:1}to{opacity:0}}
.ps-root.is-compact .ps-name{display:none}
.ps-tip.is-swap{animation:ps-tip-in .16s var(--ps-ease) backwards}
@keyframes ps-tip-in{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}
.ps-bdot{opacity:0;transform:scale(.5);transition:opacity .16s var(--ps-ease),transform .32s var(--ps-ease)}
.ps-bdot.is-past{opacity:1;transform:none}
.ps-ticks line{transition:stroke .24s var(--ps-ease),opacity .24s var(--ps-ease)}
@keyframes ps-sharpen{0%{opacity:0;-webkit-text-fill-color:transparent;text-shadow:0 0 10px currentColor}to{opacity:1;-webkit-text-fill-color:transparent;text-shadow:0 0 0 currentColor}}
@media (prefers-reduced-motion:reduce){.ps-root *{animation-duration:1ms!important;animation-delay:0s!important;transition-duration:1ms!important}}
`;

function Words({ text }: { text: string }) {
  return (
    <>
      {text.split(" ").map((w, i) => (
        <span
          key={i}
          className="ps-w8 inline-block whitespace-pre"
          style={{ "--w": i } as CSSProperties}
        >
          {w}{" "}
        </span>
      ))}
    </>
  );
}

function StepArt({
  art,
  state,
  uid,
}: {
  art: Art;
  state: "on" | "out" | "off";
  uid: string;
}) {
  const ht = `${uid}-ht`;
  return (
    <svg
      className="ps-art"
      data-s={state}
      viewBox="0 0 616 486"
      aria-hidden="true"
      style={{ "--n": art.n } as CSSProperties}
    >
      <defs>
        <pattern id={ht} width="3.4" height="3.4" patternUnits="userSpaceOnUse">
          <circle cx="1.7" cy="1.7" r="0.62" fill="currentColor" stroke="none" />
        </pattern>
      </defs>
      {state !== "off" &&
        art.p.map(([k, g, d], i) => (
          <path
            key={i}
            d={d}
            className={CLS[k]}
            style={{ "--g": g } as CSSProperties}
            pathLength={k === "l" || k === "z" ? 1 : undefined}
            fill={k === "h" ? `url(#${ht})` : undefined}
            fillRule={
              k === "W"
                ? "nonzero"
                : k === "l" || k === "z" || k === "d"
                  ? undefined
                  : "evenodd"
            }
          />
        ))}
      {state !== "off" &&
        art.t.map(([t, x, y, a], i) => (
          <text
            key={t}
            className="ps-t fill-muted-foreground"
            x={x}
            y={y}
            textAnchor={a}
            style={{ "--i": i } as CSSProperties}
          >
            {t}
          </text>
        ))}
    </svg>
  );
}

function scrollParent(el: HTMLElement): HTMLElement | Window {
  for (let p = el.parentElement; p; p = p.parentElement) {
    const o = getComputedStyle(p).overflowY;
    if ((o === "auto" || o === "scroll") && p.scrollHeight > p.clientHeight)
      return p;
  }
  return window;
}

export function ProcessStepper({
  heading = "5 steps",
  headingMuted = "from the first call to launch",
  steps = PROCESS_STEPS,
  stepLength = 60,
  drawSpeed = 1,
  className = "",
}: ProcessStepperProps) {
  const list = steps.slice(0, ART.length);
  const n = list.length;
  const titles = list.map((s) => s.title).join("\n");
  const uid = useId().replace(/:/g, "");
  const [active, setActive] = useState(0);
  const [leaving, setLeaving] = useState<number | null>(null);
  const rootRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const ticksRef = useRef<SVGSVGElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);
  const numRef = useRef<HTMLSpanElement>(null);
  const nameRef = useRef<HTMLSpanElement>(null);
  const oldRef = useRef<HTMLSpanElement>(null);
  const tipRef = useRef<HTMLSpanElement>(null);
  const blobRef = useRef<HTMLSpanElement>(null);
  const neckRef = useRef<HTMLSpanElement>(null);
  const measureRef = useRef<HTMLSpanElement>(null);
  const dotsRef = useRef<(HTMLButtonElement | null)[]>([]);
  const bdotsRef = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    if (leaving === null) return;
    const t = setTimeout(() => setLeaving(null), 320);
    return () => clearTimeout(t);
  }, [leaving, active]);

  useLayoutEffect(() => {
    const R = rootRef.current,
      T = trackRef.current,
      S = ticksRef.current,
      pill = pillRef.current;
    const num = numRef.current,
      name = nameRef.current,
      old = oldRef.current,
      tip = tipRef.current;
    const blob = blobRef.current,
      neck = neckRef.current,
      M = measureRef.current;
    if (
      !R ||
      !T ||
      !S ||
      !pill ||
      !num ||
      !name ||
      !old ||
      !tip ||
      !blob ||
      !neck ||
      !M ||
      n < 2
    )
      return;
    const names = titles.split("\n");
    const dots = dotsRef.current,
      bdots = bdotsRef.current;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const k = { W: 0, pillH: 36, dot: 24, neck: 0, flipGap: Infinity };
    let tt: number[] = [],
      w: number[] = [],
      nw: number[] = [];
    let ticks: { x: number; el: SVGLineElement; past: boolean; h: number }[] =
      [];
    let smooth = -1,
      lag = 0,
      vt = 0,
      cur = -1,
      last = 0;
    let flip = 0,
      ot = 0,
      fromOt = 0,
      flipAt = 0,
      oldFlip = 0,
      oldW = 0,
      oldUntil = 0;

    const progress = () => {
      const r = R.getBoundingClientRect();
      return clamp(-r.top / Math.max(1, r.height - innerHeight));
    };
    const xAt = (s: number) => {
      const i = Math.min(n - 2, Math.max(0, Math.floor(s)));
      return tt[i] + (tt[i + 1] - tt[i]) * (s - i) + 0.5;
    };
    const restart = (el: HTMLElement, c: string) => {
      el.classList.remove(c);
      void el.offsetWidth;
      el.classList.add(c);
    };

    const frame = (now: number, force = false) => {
      if (!tt.length) return;
      const dt = last && !force ? Math.min(64, now - last) : 16.7;
      last = now;
      const raw = clamp(progress() * n - 0.5, 0, n - 1);
      smooth =
        force || reduce || smooth < 0
          ? raw
          : smooth + (raw - smooth) * (1 - Math.exp(-dt / MOTION.smooth));
      const lagT = -16.7 / Math.log(MOTION.lag);
      lag =
        force || reduce
          ? smooth
          : lag + (raw - lag) * (1 - Math.exp(-dt / (MOTION.smooth + 2 * lagT)));
      const Nt = xAt(smooth),
        Vt = xAt(lag),
        half = k.pillH / 2;
      const fits = (i: number) => Nt - half + w[i] <= k.W - PAD;
      let at = Math.round(smooth);
      if (at > 0 && !fits(at) && fits(at - 1)) at -= 1;
      if (at !== cur) {
        const first = cur < 0;
        if (!first && !reduce) {
          old.textContent = name.textContent;
          oldFlip = flip;
          oldW = nw[cur];
          oldUntil = now + 260;
          restart(old, "is-out");
        }
        const prev = cur;
        cur = at;
        num.textContent = String(cur + 1);
        name.textContent = names[cur];
        tip.textContent = names[cur];
        if (!first && !reduce) {
          restart(pill, "is-swap");
          restart(tip, "is-swap");
        }
        dots.forEach((d, i) =>
          i === cur
            ? d?.setAttribute("aria-current", "step")
            : d?.removeAttribute("aria-current")
        );
        setActive(cur);
        if (!first) setLeaving(prev);
      }
      const want = fits(cur) ? 0 : 1;
      if (want !== flip) {
        flip = want;
        fromOt = ot;
        flipAt = now;
      }
      ot =
        force || reduce
          ? want
          : fromOt + (want - fromOt) * ease3(clamp((now - flipAt) / FLIP_MS));
      const step = (w[cur] - vt) * (1 - 0.72 ** (dt / 16.7));
      vt = force || reduce || !vt ? w[cur] : vt + clamp(step, -3.5, 3.5);
      const over = Math.max(
        ot,
        clamp((Nt - half + vt - (k.W - PAD)) / Math.max(1, vt - k.pillH))
      );
      const fit = (x: number) => clamp(x, PAD + vt / 2, k.W - PAD - vt / 2);
      const shift = ((1 - 2 * over) * (vt - k.pillH)) / 2;
      const a = fit(Nt + shift),
        b = fit(Vt + shift),
        left = a - vt / 2;
      pill.style.width = `${vt.toFixed(2)}px`;
      pill.style.transform = `translate3d(${left.toFixed(2)}px,0,0)`;
      num.style.transform = `translate3d(${(Nt - k.dot / 2 - left).toFixed(2)}px,0,0)`;
      name.style.transform = `translate3d(${((flip ? Nt - half - nw[cur] : Nt + half) - left).toFixed(2)}px,-50%,0)`;
      if (now < oldUntil)
        old.style.transform = `translate3d(${((oldFlip ? Nt - half - oldW : Nt + half) - left).toFixed(2)}px,-50%,0)`;
      else old.classList.remove("is-out");
      const bx = Math.min(a, b) - vt / 2,
        bw = Math.abs(a - b) + vt;
      blob.style.width = `${bw.toFixed(2)}px`;
      blob.style.transform = `translate3d(${bx.toFixed(2)}px,0,0)`;
      let nx = 0,
        nf = 0,
        gap = Infinity;
      for (let i = n - 1; i >= 0; i--)
        if (tt[i] + 0.5 + k.dot / 2 <= bx) {
          nx = tt[i] + 0.5;
          nf = bx + vt / 2;
          gap = bx - (nx + k.dot / 2);
          break;
        }
      const G = k.neck + (Math.min(k.neck, k.flipGap) - k.neck) * over;
      const nh =
        gap <= 0 || reduce ? 0 : k.dot * 0.62 * Math.max(0, 1 - gap / G);
      neck.style.setProperty("--nh", `${nh < 3 ? 0 : nh.toFixed(2)}px`);
      neck.style.width = `${Math.max(0, nf - nx).toFixed(2)}px`;
      neck.style.transform = `translate3d(${nx.toFixed(2)}px,0,0)`;
      const reach = Math.max(Nt, Vt),
        r = k.dot / 2 - 2;
      dots.forEach((d, i) => {
        if (!d) return;
        const x = tt[i] + 0.5;
        d.classList.toggle("is-past", x <= reach + 0.5);
        d.classList.toggle("is-covered", x + r > bx && x - r < bx + bw);
        d.classList.toggle("is-here", i === cur && x <= Nt + 0.5);
        d.classList.toggle("is-ahead", i === cur && x > Nt + 0.5);
      });
      bdots.forEach((d, i) =>
        d?.classList.toggle("is-past", tt[i] + 0.5 <= reach + 0.5)
      );
      for (const t of ticks) {
        const past = t.x + 0.5 <= reach + 0.5;
        if (past !== t.past) {
          t.past = past;
          t.el.classList.toggle("is-past", past);
        }
        const e = Math.max(0, bx - t.x, t.x - (bx + bw));
        const h =
          Math.round(
            (TICK.rest +
              (TICK.peak - TICK.rest) * ease3(clamp(1 - e / TICK.reach))) *
              2
          ) / 2;
        if (h !== t.h) {
          t.h = h;
          t.el.setAttribute("y1", String(Y + (h - TICK.w) / 2));
          t.el.setAttribute("y2", String(Y - (h - TICK.w) / 2));
        }
      }
    };

    const measure = () => {
      const W = T.clientWidth;
      if (!W) return;
      R.classList.remove("is-compact");
      Object.assign(k, {
        W,
        pillH: pill.offsetHeight,
        dot: dots[0]?.offsetWidth ?? 24,
      });
      const half = k.pillH / 2;
      const pills = [...M.children] as HTMLElement[];
      const place = () =>
        Array.from({ length: n }, (_, i) =>
          Math.round(PAD + half + ((W - 2 * PAD - k.pillH - 1) * i) / (n - 1))
        );
      const widths = () =>
        pills.map((p) => Math.ceil(p.getBoundingClientRect().width));
      tt = place();
      w = widths();
      nw = pills.map((p) => p.lastElementChild!.getBoundingClientRect().width);
      if (
        tt[n - 1] + half - w[n - 1] - 6 < tt[n - 2] + k.dot / 2 ||
        w.some((x, i) => i < n - 1 && tt[i] - half + x + 6 > tt[i + 1] - k.dot / 2)
      ) {
        R.classList.add("is-compact");
        tt = place();
        w = widths();
      }
      const span = tt[1] - tt[0];
      k.neck = Math.min(
        (MOTION.neck * span) / (1200 / n),
        span - (k.pillH + k.dot) / 2
      );
      k.flipGap = tt[n - 1] + half - w[n - 1] - (tt[n - 2] + k.dot / 2);
      dots.forEach((d, i) => d && (d.style.left = `${tt[i] + 0.5}px`));
      bdots.forEach((d, i) => d && (d.style.left = `${tt[i] + 0.5}px`));
      const xs: number[] = [];
      for (let g = 0; g < n - 1; g++) {
        const gw = tt[g + 1] - tt[g],
          c = Math.max(4, Math.round(gw / 12));
        for (let j = 0; j < c; j++) xs.push(tt[g] + Math.round((j * gw) / c));
      }
      xs.push(tt[n - 1]);
      S.setAttribute("viewBox", `0 0 ${W} ${Y}`);
      S.replaceChildren();
      ticks = xs
        .filter((x) => tt.every((t) => Math.abs(x - t) >= k.dot / 2 + 4))
        .map((x) => {
          const el = document.createElementNS(SVGNS, "line");
          el.setAttribute("class", TICK_CLS);
          for (const [a, v] of [
            ["x1", x + 0.5],
            ["x2", x + 0.5],
            ["y1", Y + (TICK.rest - TICK.w) / 2],
            ["y2", Y - (TICK.rest - TICK.w) / 2],
          ] as const)
            el.setAttribute(a, String(v));
          S.append(el);
          return { x, el, past: false, h: TICK.rest };
        });
      frame(performance.now(), true);
    };

    let raf = 0,
      live = false;
    const loop = (t: number) => {
      frame(t);
      raf = live ? requestAnimationFrame(loop) : 0;
    };
    const io = new IntersectionObserver(([e]) => {
      live = e.isIntersecting;
      if (live && !raf) {
        last = 0;
        raf = requestAnimationFrame(loop);
      }
    });
    io.observe(R);
    const ro = new ResizeObserver(() => T.clientWidth !== k.W && measure());
    ro.observe(T);
    measure();
    document.fonts?.ready.then(measure);
    return () => {
      live = false;
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
    };
  }, [n, titles]);

  const goTo = (i: number) => {
    const R = rootRef.current;
    if (!R) return;
    const r = R.getBoundingClientRect();
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    scrollParent(R).scrollBy({
      top: r.top + (r.height - innerHeight) * ((i + 0.5) / n),
      behavior: reduce ? "auto" : "smooth",
    });
  };

  return (
    <section
      ref={rootRef}
      id="how-it-works"
      className={`ps-root relative w-full bg-transparent text-foreground ${className}`}
      style={
        {
          height: `calc(100svh + ${(n - 1) * stepLength}svh)`,
          "--ps-k": Math.max(0.25, drawSpeed),
        } as CSSProperties
      }
    >
      <style>{CSS}</style>
      <div className="sticky top-0 grid h-[100svh] content-center overflow-x-clip px-5 py-6">
        <div className="mx-auto grid w-full max-w-[1080px] grid-cols-[minmax(0,1fr)] justify-items-center">
          <h2 className="max-w-[30em] text-center text-[clamp(28px,1.5vw+22px,40px)] font-medium leading-[1.15] tracking-[-0.02em]">
            <span className="text-foreground">{heading}</span>{" "}
            <span className="text-muted-foreground">{headingMuted}</span>
          </h2>

          <div
            ref={trackRef}
            className="relative mt-10 h-[52px] w-full max-w-[880px] rounded-[28px] bg-muted border border-border [.is-compact_&]:mt-[88px]"
          >
            <svg width="0" height="0" className="absolute" aria-hidden="true">
              <filter
                id={`${uid}-goo`}
                x="-5%"
                y="-60%"
                width="110%"
                height="220%"
                colorInterpolationFilters="sRGB"
              >
                <feGaussianBlur stdDeviation="5" />
                <feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 30 -13" />
              </filter>
            </svg>
            <svg
              ref={ticksRef}
              className="ps-ticks absolute left-0 top-0 h-[26px] w-full overflow-visible"
              strokeWidth={1}
              strokeLinecap="round"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-x-0 -inset-y-6"
              style={{ filter: `url(#${uid}-goo)` }}
              aria-hidden="true"
            >
              {list.map((_, i) => (
                <span
                  key={i}
                  ref={(el) => {
                    bdotsRef.current[i] = el;
                  }}
                  className="ps-bdot absolute top-[38px] -ml-3 size-6 rounded-full bg-primary"
                />
              ))}
              <span
                ref={neckRef}
                className="absolute left-0 top-[calc(50px-var(--nh,0px)/2)] h-[var(--nh,0px)] rounded-full bg-primary"
              />
              <span
                ref={blobRef}
                className="absolute left-0 top-8 h-9 rounded-full bg-primary"
              />
            </div>

            <ol aria-label="Steps" className="absolute inset-0 m-0 list-none p-0">
              {list.map((s, i) => (
                <li key={i}>
                  <button
                    ref={(el) => {
                      dotsRef.current[i] = el;
                    }}
                    type="button"
                    onClick={() => goTo(i)}
                    aria-label={`Step ${i + 1}: ${s.title}`}
                    className="absolute top-[14px] -ml-3 grid size-6 cursor-pointer place-items-center rounded-full border-0 bg-background p-0 font-mono text-[12px] leading-[1.2] tracking-[.02em] text-muted-foreground ring-1 ring-inset ring-border hover:text-foreground hover:ring-muted-foreground/60 focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-primary [&.is-ahead]:opacity-0 [&.is-covered]:opacity-0 [&.is-here.is-here]:!text-transparent [&.is-past]:!bg-transparent [&.is-past]:!text-primary-foreground [&.is-past]:!ring-0"
                    style={{
                      transition: `background-color .28s ${HOVER},box-shadow .28s ${HOVER},color .28s ${HOVER},opacity .16s ${EASE}`,
                    }}
                  >
                    {i + 1}
                  </button>
                </li>
              ))}
            </ol>

            <span
              ref={pillRef}
              aria-hidden="true"
              className="ps-pill pointer-events-none absolute left-0 top-2 h-9 overflow-hidden whitespace-nowrap text-primary-foreground"
            >
              <span
                ref={numRef}
                className="ps-num absolute left-0 top-[6px] grid size-6 place-items-center rounded-full bg-primary-foreground/15 font-mono text-[12px] leading-[1.2] tracking-[.02em]"
              />
              <span
                ref={nameRef}
                className="ps-name absolute left-0 top-1/2 text-[14.5px] font-medium leading-[1.25] tracking-[-0.006em]"
              />
              <span
                ref={oldRef}
                className="ps-name ps-old absolute left-0 top-1/2 text-[14.5px] font-medium leading-[1.25] tracking-[-0.006em]"
              />
            </span>
            <span
              ref={tipRef}
              aria-hidden="true"
              className="ps-tip absolute bottom-[calc(100%+16px)] left-1/2 hidden -translate-x-1/2 whitespace-nowrap rounded-full bg-primary px-4 py-2 text-[14.5px] leading-[1.3] text-primary-foreground [.is-compact_&]:block"
            />
            <span
              ref={measureRef}
              aria-hidden="true"
              className="pointer-events-none invisible absolute left-0 top-0"
            >
              {list.map((s, i) => (
                <span
                  key={i}
                  className="absolute flex h-9 w-max items-center gap-1 whitespace-nowrap pl-[6px] pr-3 [.is-compact_&]:pr-[6px]"
                >
                  <span className="size-6 flex-none" />
                  <span className="ps-name text-[14.5px] font-medium tracking-[-0.006em]">
                    {s.title}
                  </span>
                </span>
              ))}
            </span>
          </div>

          <div
            aria-live="polite"
            className="mt-4 grid w-full rounded-[28px] border border-border bg-background/95 p-3 shadow-[var(--soft-shadow)] backdrop-blur-sm"
          >
            {list.map((s, i) => {
              const on = i === active;
              return (
                <article
                  key={i}
                  aria-hidden={!on}
                  className={`[grid-area:1/1] grid grid-cols-1 gap-3 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] ${on ? "" : "pointer-events-none"}`}
                >
                  <div
                    className="ps-text order-2 grid grid-rows-[auto_1fr_auto_auto] justify-items-start gap-3 p-6 md:order-none"
                    data-on={on}
                  >
                    <span className="grid size-8 place-items-center rounded-full bg-muted font-mono text-[12px] tracking-[.02em] text-foreground border border-border">
                      {i + 1}
                    </span>
                    <h3 className="row-start-3 text-[21px] font-medium leading-[1.25] tracking-[-0.015em] text-foreground">
                      <Words text={s.title} />
                    </h3>
                    <p className="row-start-4 max-w-[34ch] text-pretty text-[14.5px] leading-[1.55] text-muted-foreground">
                      {s.description}
                    </p>
                  </div>
                  <div
                    className={`relative max-h-[54svh] w-full justify-self-end overflow-hidden rounded-2xl text-foreground/85 ${on ? "bg-foreground/[0.04]" : ""}`}
                    style={{
                      aspectRatio: "616 / 486",
                      transform: on ? "none" : "scale(.98)",
                      transition: on
                        ? `transform .6s ${EASE} 60ms`
                        : `transform .2s ${EASE}`,
                    }}
                  >
                    <StepArt
                      art={ART[i]}
                      state={on ? "on" : leaving === i ? "out" : "off"}
                      uid={`${uid}-${i}`}
                    />
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProcessStepper;
