/* ORMA icon set (3 Dec 2026).
   Two families, drawn for ORMA:
   - print icons: a dark outline with a soft colour print set slightly off
     behind it. For the dog, the reasons behind a verdict, Dog safety topics
     and empty screens.
   - line icons: one colour, no fill. For trail facts and controls.
   Use: ORMAIcons.print("dog"), ORMAIcons.print("heat", { mark: "stop" }),
   ORMAIcons.line("search"), or in markup <span data-orma-icon="print:dog">
   (filled in on page load and by ORMAIcons.upgrade(root)).
   Icons are decorative: they are hidden from screen readers, so always pair
   one with visible text or an aria-label on its control. */
(function(global){
  const INK = "#2E4034";
  const PRINT = {
 "dog": { "c": "#E8C9A0", "p": "M12 5.2C16 5.2 18.2 7.6 18.2 11.2 18.2 15.8 15.6 19.2 12 19.2 8.4 19.2 5.8 15.8 5.8 11.2 5.8 7.6 8 5.2 12 5.2ZM8 6.3C5.2 4.8 2.8 7 3.3 10.8 3.6 13.4 4.9 15 6.2 14.3ZM16 6.3C18.8 4.8 21.2 7 20.7 10.8 20.4 13.4 19.1 15 17.8 14.3Z", "o": "M12 5.2C16 5.2 18.2 7.6 18.2 11.2 18.2 15.8 15.6 19.2 12 19.2 8.4 19.2 5.8 15.8 5.8 11.2 5.8 7.6 8 5.2 12 5.2ZM8 6.3C5.2 4.8 2.8 7 3.3 10.8 3.6 13.4 4.9 15 6.2 14.3M16 6.3C18.8 4.8 21.2 7 20.7 10.8 20.4 13.4 19.1 15 17.8 14.3M12 15.6v.9M9.9 16.6c.7.9 1.6.8 2.1-.1.5.9 1.4 1 2.1.1", "s": "M8.85 11a0.75 0.75 0 1 0 1.5 0a0.75 0.75 0 1 0 -1.5 0M13.65 11a0.75 0.75 0 1 0 1.5 0a0.75 0.75 0 1 0 -1.5 0M10.8 13.4h2.4a.45.45 0 0 1 .33.76l-1.2 1.25a.45.45 0 0 1-.66 0l-1.2-1.25a.45.45 0 0 1 .33-.76Z" },
 "dog-happy": {"c": "#E8C9A0", "p": "M12 5.2C16 5.2 18.2 7.6 18.2 11.2 18.2 15.8 15.6 19.2 12 19.2 8.4 19.2 5.8 15.8 5.8 11.2 5.8 7.6 8 5.2 12 5.2ZM8 6.3C5.2 4.8 2.8 7 3.3 10.8 3.6 13.4 4.9 15 6.2 14.3ZM16 6.3C18.8 4.8 21.2 7 20.7 10.8 20.4 13.4 19.1 15 17.8 14.3Z", "o": "M12 5.2C16 5.2 18.2 7.6 18.2 11.2 18.2 15.8 15.6 19.2 12 19.2 8.4 19.2 5.8 15.8 5.8 11.2 5.8 7.6 8 5.2 12 5.2ZM8 6.3C5.2 4.8 2.8 7 3.3 10.8 3.6 13.4 4.9 15 6.2 14.3M16 6.3C18.8 4.8 21.2 7 20.7 10.8 20.4 13.4 19.1 15 17.8 14.3", "s": "M8.8 10.1a.8.8 0 1 0 1.6 0a.8.8 0 1 0-1.6 0M13.6 10.1a.8.8 0 1 0 1.6 0a.8.8 0 1 0-1.6 0M10.85 11.7h2.3a.45.45 0 0 1 .33.76l-1.15 1.2a.45.45 0 0 1-.66 0l-1.15-1.2a.45.45 0 0 1 .33-.76Z", "x": "<path d=\"M9.3 14c.7.8 2 .8 2.7-.1.7.9 2 .9 2.7.1 0 1.8-1.1 2.9-2.7 2.9s-2.7-1.1-2.7-2.9Z\" fill=\"#2E4034\" stroke=\"#2E4034\" stroke-width=\"1.1\" stroke-linejoin=\"round\"/><path d=\"M10.7 16.15c.3-.6.8-.9 1.3-.9s1 .3 1.3.9c-.3.5-.8.75-1.3.75s-1-.25-1.3-.75Z\" fill=\"#EE9C8C\"/>"},
 "paws": { "c": "#F2A894", "p": "M12 12.5c-3 0-5 2.6-5 4.7 0 1.5 1.2 2.6 2.7 2.6 1 0 1.5-.5 2.3-.5s1.3.5 2.3.5c1.5 0 2.7-1.1 2.7-2.6 0-2.1-2-4.7-5-4.7ZM4.3 10.2a1.5 2 0 1 0 3 0a1.5 2 0 1 0 -3 0M7.9 6.3a1.5 2.1 0 1 0 3 0a1.5 2.1 0 1 0 -3 0M13.1 6.3a1.5 2.1 0 1 0 3 0a1.5 2.1 0 1 0 -3 0M16.7 10.2a1.5 2 0 1 0 3 0a1.5 2 0 1 0 -3 0", "o": "M12 12.5c-3 0-5 2.6-5 4.7 0 1.5 1.2 2.6 2.7 2.6 1 0 1.5-.5 2.3-.5s1.3.5 2.3.5c1.5 0 2.7-1.1 2.7-2.6 0-2.1-2-4.7-5-4.7ZM4.3 10.2a1.5 2 0 1 0 3 0a1.5 2 0 1 0 -3 0M7.9 6.3a1.5 2.1 0 1 0 3 0a1.5 2.1 0 1 0 -3 0M13.1 6.3a1.5 2.1 0 1 0 3 0a1.5 2.1 0 1 0 -3 0M16.7 10.2a1.5 2 0 1 0 3 0a1.5 2 0 1 0 -3 0" },
 "peaks": { "c": "#C9D3CF", "p": "M2 20L6 9l2.5 4L12 4l3.5 9L18 8l4 12Z", "o": "M2 20L6 9l2.5 4L12 4l3.5 9L18 8l4 12Z" },
 "heat": { "c": "#F6CF6B", "p": "M7.8 12a4.2 4.2 0 1 0 8.4 0a4.2 4.2 0 1 0 -8.4 0", "o": "M7.8 12a4.2 4.2 0 1 0 8.4 0a4.2 4.2 0 1 0 -8.4 0M12 2.5v2.3M12 19.2v2.3M2.5 12h2.3M19.2 12h2.3M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6" },
 "water": { "c": "#A9D3E3", "p": "M12 3C12 3 6 10 6 14.5a6 6 0 0 0 12 0C18 10 12 3 12 3Z", "o": "M12 3C12 3 6 10 6 14.5a6 6 0 0 0 12 0C18 10 12 3 12 3ZM9 15a3 3 0 0 0 2.5 2.8" },
 "shade": { "c": "#A8D5B0", "p": "M12 3L6.5 10.5h2.7L5 17h14l-4.2-6.5h2.7Z", "o": "M12 3L6.5 10.5h2.7L5 17h14l-4.2-6.5h2.7ZM12 17v4" },
 "steepness": { "c": "#E8C9A0", "p": "M3 20h18V7Z", "o": "M3 20h18V7ZM7 12.5l5.5-4.2M12.5 8.3H9.6M12.5 8.3v2.9" },
 "rough-ground": { "c": "#C9D3CF", "p": "M2.5 20l3-7.5 5.5-2 3 5 1 4.5ZM15 20l1.8-5 3.7 1 1 4Z", "o": "M2.5 20l3-7.5 5.5-2 3 5 1 4.5ZM15 20l1.8-5 3.7 1 1 4ZM6.5 15l2.5 1.5" },
 "drops": { "c": "#F2A894", "p": "M2.5 9.5H11c1.4 0 2 .9 2 2.1v8.9H2.5Z", "o": "M2.5 9.5H11c1.4 0 2 .9 2 2.1v8.9M8.5 6.2c4.5-2 9-.2 9 5.3V17M15.3 14.8l2.2 2.4 2.2-2.4M15.5 20.5h5.5" },
 "snow": { "c": "#A9D3E3", "p": "M6 12a6 6 0 1 0 12 0a6 6 0 1 0 -12 0", "o": "M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9M9.8 4.6L12 6.6l2.2-2M9.8 19.4L12 17.4l2.2 2M4.6 11.6l2.8-.9-.7-2.9M19.4 12.4l-2.8.9.7 2.9M6.7 16.2l.7-2.9-2.8-.9M17.3 7.8l-.7 2.9 2.8.9" },
 "altitude": { "c": "#C9D3CF", "p": "M3 20L11 8l8 12Z", "o": "M3 20L11 8l8 12ZM11 8V3.2l4.2 1.6L11 6.4M8.2 12.2l2.8 2 2.8-2" },
 "livestock": { "c": "#F6CF6B", "p": "M8.5 7h7l3 11H5.5Z", "o": "M8.5 7h7l3 11H5.5ZM9.5 7V4.5h5V7M10.6 20a1.4 1.4 0 1 0 2.8 0a1.4 1.4 0 1 0 -2.8 0" },
 "wildlife": { "c": "#E8C9A0", "p": "M12 20.5C10.4 20.5 9.6 19 9.4 17L8.8 12.6C8.6 11 10 10 12 10s3.4 1 3.2 2.6L14.6 17c-.2 2-1 3.5-2.6 3.5Z", "o": "M12 20.5C10.4 20.5 9.6 19 9.4 17L8.8 12.6C8.6 11 10 10 12 10s3.4 1 3.2 2.6L14.6 17c-.2 2-1 3.5-2.6 3.5ZM8.9 12C7 12.4 5.2 11.6 4.2 10 6 9.4 7.8 9.8 9 11M15.1 12c1.9.4 3.7-.4 4.7-2-1.8-.6-3.6-.2-4.8 1M10.4 10C10 8 8.4 7.4 7.6 5.6 7.2 4.6 7.2 3.6 7.4 2.8M8.6 7.4C7.2 7.4 5.8 6.8 5 5.4M9.6 8.6c.6-1.2.6-2.6.2-3.6M13.6 10c.4-2 2-2.6 2.8-4.4.4-1 .4-2 .2-2.8M15.4 7.4c1.4 0 2.8-.6 3.6-2M14.4 8.6c-.6-1.2-.6-2.6-.2-3.6", "s": "M10 14a0.6 0.6 0 1 0 1.2 0a0.6 0.6 0 1 0 -1.2 0M12.8 14a0.6 0.6 0 1 0 1.2 0a0.6 0.6 0 1 0 -1.2 0M10.9 18.5a1.1 0.75 0 1 0 2.2 0a1.1 0.75 0 1 0 -2.2 0" },
 "plants": { "c": "#F2A894", "p": "M9.7 5.6a2.3 2.3 0 1 0 4.6 0a2.3 2.3 0 1 0 -4.6 0M13.3 9a2.3 2.3 0 1 0 4.6 0a2.3 2.3 0 1 0 -4.6 0M9.7 12.4a2.3 2.3 0 1 0 4.6 0a2.3 2.3 0 1 0 -4.6 0M6.1000000000000005 9a2.3 2.3 0 1 0 4.6 0a2.3 2.3 0 1 0 -4.6 0", "o": "M9.7 5.6a2.3 2.3 0 1 0 4.6 0a2.3 2.3 0 1 0 -4.6 0M13.3 9a2.3 2.3 0 1 0 4.6 0a2.3 2.3 0 1 0 -4.6 0M9.7 12.4a2.3 2.3 0 1 0 4.6 0a2.3 2.3 0 1 0 -4.6 0M6.1000000000000005 9a2.3 2.3 0 1 0 4.6 0a2.3 2.3 0 1 0 -4.6 0M12 14.7V21M12 18.5c2-2.2 4-2.4 5.2-1.8" },
 "lead": { "c": "#A8D5B0", "p": "M8.5 10.5C5.5 11.5 2.8 9.2 3.2 6.4 3.6 3.6 6.8 2.4 9 4.2c2 1.6 1.6 4.6-.5 6.3Z", "o": "M8.5 10.5C5.5 11.5 2.8 9.2 3.2 6.4 3.6 3.6 6.8 2.4 9 4.2c2 1.6 1.6 4.6-.5 6.3ZM8.5 10.5C10.5 14.5 14.5 12.5 16 16M17.5 18.2c2.3.2 3.3 2.4 1.9 3.4-1.2.8-2.6 0-2.4-1.2M15.400000000000002 17.3a1.2 1.2 0 1 0 2.4 0a1.2 1.2 0 1 0 -2.4 0" },
 "dog-rules": { "c": "#F1E3B8", "p": "M5 4h14v9H5Z", "o": "M5 4h14v9H5ZM12 13v8M9 21h6M8 7.3h8M8 9.9h5" },
 "cable-car": { "c": "#F6CF6B", "p": "M6 11h12v8.5H6Z", "o": "M6 11h12v8.5H6ZM12 11V6.2M3 8.2L21 4.2M6 15h12M12 15v4.5" },
 "rifugio": { "c": "#F2A894", "p": "M5 11v9h14v-9L12 4.5Z", "o": "M3 12.5L12 4.5l9 8M5 10.8V20h14v-9.2M10 20v-5h4v5" },
 "breed-and-build": { "c": "#E8C9A0", "p": "", "o": "", "x": "<g transform=\"translate(-1.3599999999999994 3.6839999999999993) scale(0.78)\"><path d=\"M12 5.2C16 5.2 18.2 7.6 18.2 11.2 18.2 15.8 15.6 19.2 12 19.2 8.4 19.2 5.8 15.8 5.8 11.2 5.8 7.6 8 5.2 12 5.2ZM8 6.3C5.2 4.8 2.8 7 3.3 10.8 3.6 13.4 4.9 15 6.2 14.3ZM16 6.3C18.8 4.8 21.2 7 20.7 10.8 20.4 13.4 19.1 15 17.8 14.3Z\" fill=\"#E8C9A0\" transform=\"translate(2.3076923076923075 2.3076923076923075)\"/><path fill=\"none\" stroke=\"#2E4034\" stroke-width=\"2.0512820512820515\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M12 5.2C16 5.2 18.2 7.6 18.2 11.2 18.2 15.8 15.6 19.2 12 19.2 8.4 19.2 5.8 15.8 5.8 11.2 5.8 7.6 8 5.2 12 5.2ZM8 6.3C5.2 4.8 2.8 7 3.3 10.8 3.6 13.4 4.9 15 6.2 14.3M16 6.3C18.8 4.8 21.2 7 20.7 10.8 20.4 13.4 19.1 15 17.8 14.3M12 15.6v.9M9.9 16.6c.7.9 1.6.8 2.1-.1.5.9 1.4 1 2.1.1\"/><path d=\"M8.85 11a0.75 0.75 0 1 0 1.5 0a0.75 0.75 0 1 0 -1.5 0M13.65 11a0.75 0.75 0 1 0 1.5 0a0.75 0.75 0 1 0 -1.5 0M10.8 13.4h2.4a.45.45 0 0 1 .33.76l-1.2 1.25a.45.45 0 0 1-.66 0l-1.2-1.25a.45.45 0 0 1 .33-.76Z\" fill=\"#2E4034\"/></g><g transform=\"translate(14 10.299999999999999) scale(0.5)\"><path d=\"M12 5.2C16 5.2 18.2 7.6 18.2 11.2 18.2 15.8 15.6 19.2 12 19.2 8.4 19.2 5.8 15.8 5.8 11.2 5.8 7.6 8 5.2 12 5.2ZM8 6.3C5.2 4.8 2.8 7 3.3 10.8 3.6 13.4 4.9 15 6.2 14.3ZM16 6.3C18.8 4.8 21.2 7 20.7 10.8 20.4 13.4 19.1 15 17.8 14.3Z\" fill=\"#E8C9A0\" transform=\"translate(3.6 3.6)\"/><path fill=\"none\" stroke=\"#2E4034\" stroke-width=\"2.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M12 5.2C16 5.2 18.2 7.6 18.2 11.2 18.2 15.8 15.6 19.2 12 19.2 8.4 19.2 5.8 15.8 5.8 11.2 5.8 7.6 8 5.2 12 5.2ZM8 6.3C5.2 4.8 2.8 7 3.3 10.8 3.6 13.4 4.9 15 6.2 14.3M16 6.3C18.8 4.8 21.2 7 20.7 10.8 20.4 13.4 19.1 15 17.8 14.3\"/><circle cx=\"9.6\" cy=\"11.5\" r=\"1\" fill=\"#2E4034\"/><circle cx=\"14.4\" cy=\"11.5\" r=\"1\" fill=\"#2E4034\"/></g>" },
 "first-aid": { "c": "#F2A894", "p": "M5 5h14v14H5Z", "o": "M7 5h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2ZM12 8.5v7M8.5 12h7" },
 "saved": { "c": "#F2A894", "p": "M12 20C5 15 3 11.5 3 8.5a4.5 4.5 0 0 1 9-1 4.5 4.5 0 0 1 9 1c0 3-2 6.5-9 11.5Z", "o": "M12 20C5 15 3 11.5 3 8.5a4.5 4.5 0 0 1 9-1 4.5 4.5 0 0 1 9 1c0 3-2 6.5-9 11.5Z" },
 "map": { "c": "#A8D5B0", "p": "M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2Z", "o": "M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2ZM9 4v14M15 6v14" },
 "journal": { "c": "#E8C9A0", "p": "M6 3h12v18H6Z", "o": "M6 3h12v18H6ZM9.5 3v18M12.5 8h3M12.5 11.5h3" },
 "swim": { "c": "#A9D3E3", "p": "M3 8h18v12H3Z", "o": "M3 9c2-2 4-2 6 0s4 2 6 0 4-2 6 0M3 14c2-2 4-2 6 0s4 2 6 0 4-2 6 0M3 19c2-2 4-2 6 0s4 2 6 0 4-2 6 0" }
};
  const LINE = {
 "distance": "M5 19c0-6 14-4 14-10M3.2 19a1.8 1.8 0 1 0 3.6 0a1.8 1.8 0 1 0 -3.6 0M17.2 7a1.8 1.8 0 1 0 3.6 0a1.8 1.8 0 1 0 -3.6 0",
 "climb": "M3 19l6-8 4 4 7-10M20 5h-4M20 5v4",
 "time": "M3.5 12a8.5 8.5 0 1 0 17 0a8.5 8.5 0 1 0 -17 0M12 7v5l3.2 2",
 "loop": "M19 8a8 8 0 1 0 1 4M19.5 3.5V8H15",
 "there-and-back": "M4 8h14M14.5 4.5L18 8l-3.5 3.5M20 16H6M9.5 12.5L6 16l3.5 3.5",
 "season": "M4 6h16v14H4ZM4 10h16M8 3.5v4M16 3.5v4",
 "search": "M4.5 10.5a6 6 0 1 0 12 0a6 6 0 1 0 -12 0M15 15l5.5 5.5",
 "filters": "M4 7h9M17 7h3M4 17h3M11 17h9M13 7a2 2 0 1 0 4 0a2 2 0 1 0 -4 0M7 17a2 2 0 1 0 4 0a2 2 0 1 0 -4 0",
 "map-pin": "M12 21c-4.5-5-6.5-8-6.5-11a6.5 6.5 0 0 1 13 0c0 3-2 6-6.5 11ZM9.8 10a2.2 2.2 0 1 0 4.4 0a2.2 2.2 0 1 0 -4.4 0",
 "layers": "M12 4l9 5-9 5-9-5ZM3 14l9 5 9-5",
 "locate": "M6 12a6 6 0 1 0 12 0a6 6 0 1 0 -12 0M12 2.5v3.5M12 18v3.5M2.5 12H6M18 12h3.5M11 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0",
 "directions": "M6 20V11a3 3 0 0 1 3-3h9M14.5 4.5L18 8l-3.5 3.5",
 "share": "M12 15V4M8 7.5L12 3.5l4 4M5 12v7.5h14V12",
 "download": "M12 4v11M8 11.5l4 4 4-4M5 20h14",
 "save": "M12 20C5 15 3 11.5 3 8.5a4.5 4.5 0 0 1 9-1 4.5 4.5 0 0 1 9 1c0 3-2 6.5-9 11.5Z",
 "star": "M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.9l-5.2 2.8 1-5.9L3.5 9.7l5.9-.8Z",
 "camera": "M4 8h3.5l1.5-2.5h6L16.5 8H20v11H4ZM8.8 13.2a3.2 3.2 0 1 0 6.4 0a3.2 3.2 0 1 0 -6.4 0",
 "report": "M6 21V4M6 5h11l-2.5 3.5L17 12H6",
 "bell": "M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15ZM10 20.5a2.2 2.2 0 0 0 4 0",
 "account": "M8.2 8.5a3.8 3.8 0 1 0 7.6 0a3.8 3.8 0 1 0 -7.6 0M4.5 20.5a7.5 7.5 0 0 1 15 0",
 "settings": "M9 12a3 3 0 1 0 6 0a3 3 0 1 0 -6 0M12 2.8v3M12 18.2v3M2.8 12h3M18.2 12h3M5.5 5.5l2.1 2.1M16.4 16.4l2.1 2.1M5.5 18.5l2.1-2.1M16.4 7.6l2.1-2.1",
 "edit": "M4 20l1-4.5L16.5 4l3.5 3.5L8.5 19ZM14 6.5l3.5 3.5",
 "delete": "M5 7h14M9.5 7V4.5h5V7M7 7l1 13h8l1-13M10.5 11v5.5M13.5 11v5.5",
 "add": "M12 5v14M5 12h14",
 "close": "M6 6l12 12M18 6L6 18",
 "menu": "M4 7h16M4 12h16M4 17h16",
 "next": "M9 5l7 7-7 7",
 "open-link": "M10 5H5v14h14v-5M13 4h7v7M20 4l-9 9"
};
  const MARK = {
    good: '<circle cx="20.5" cy="20.5" r="4.6" fill="#2C5C34" stroke="#fff" stroke-width="1.2"/><path d="M18.4 20.6l1.5 1.5 2.7-3" fill="none" stroke="#fff" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>',
    care: '<path d="M20.5 15.2l5 9h-10Z" fill="#8A5A16" stroke="#fff" stroke-width="1.2" stroke-linejoin="round"/><path d="M20.5 18.6v2.6M20.5 22.6v.1" stroke="#fff" stroke-width="1.4" stroke-linecap="round"/>',
    stop: '<circle cx="20.5" cy="20.5" r="4.6" fill="#9C3A25" stroke="#fff" stroke-width="1.2"/><path d="M18.8 18.8l3.4 3.4M22.2 18.8l-3.4 3.4" stroke="#fff" stroke-width="1.4" stroke-linecap="round"/>',
  };
  const STROKE = 'fill="none" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"';
  function open(viewBox, cls){
    return '<svg class="orma-icon ' + cls + '" viewBox="' + viewBox + '" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">';
  }
  function print(name, opts){
    const icon = PRINT[name];
    if(!icon) return "";
    const mark = opts && MARK[opts.mark] ? MARK[opts.mark] : "";
    return open("0 0 26 26", "orma-icon--print")
      + (icon.p ? '<path d="' + icon.p + '" fill="' + icon.c + '" transform="translate(1.8 1.8)"/>' : "")
      + (icon.o ? '<path d="' + icon.o + '" stroke="' + INK + '" ' + STROKE + "/>" : "")
      + (icon.s ? '<path d="' + icon.s + '" fill="' + INK + '"/>' : "")
      + (icon.x || "") + mark + "</svg>";
  }
  function line(name){
    const d = LINE[name];
    if(!d) return "";
    return open("0 0 24 24", "orma-icon--line") + '<path d="' + d + '" stroke="currentColor" ' + STROKE + "/></svg>";
  }
  function html(spec, opts){
    const parts = String(spec || "").split(":");
    return parts[0] === "line" ? line(parts[1]) : print(parts[1] || parts[0], opts);
  }
  function upgrade(root){
    const scope = root || global.document;
    if(!scope || !scope.querySelectorAll) return;
    scope.querySelectorAll("[data-orma-icon]").forEach(function(el){
      if(el.getAttribute("data-orma-icon-done") === el.getAttribute("data-orma-icon")) return;
      const markup = html(el.getAttribute("data-orma-icon"), { mark: el.getAttribute("data-orma-mark") });
      if(!markup) return;
      el.innerHTML = markup;
      el.setAttribute("aria-hidden", "true");
      el.setAttribute("data-orma-icon-done", el.getAttribute("data-orma-icon"));
    });
  }
  const api = { print: print, line: line, html: html, upgrade: upgrade, printNames: Object.keys(PRINT), lineNames: Object.keys(LINE) };
  global.ORMAIcons = api;
  if(typeof module !== "undefined" && module.exports) module.exports = api;
  if(global.document){
    if(global.document.readyState === "loading") global.document.addEventListener("DOMContentLoaded", function(){ upgrade(); });
    else upgrade();
  }
})(typeof window !== "undefined" ? window : globalThis);
