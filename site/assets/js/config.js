/* Everything that makes the terminal yours. Edit this file; terminal.js renders the screen from it.

   SITES      what `ls` lists. One line per site.
                n     the name you type (`open kitchen`), lowercase, no spaces
                url   where `open` goes, in a new tab
                d     one sentence for the listing
                gate  true shows [gate]: the site sits behind its own login. It is a label only;
                      this page checks nothing and holds no secrets.
                to    for a site on another domain: the domain, shown after the sentence ([->])
   ELSEWHERE  what `ls /elsewhere` lists: the same shape, for your other places on the web. */
window.PORTAL = {
  banner: ["SANDALS", "ROCKS"],   // the pixel-font banner: A-Z, 0-9 and a few marks. One word per line on a phone.
  name: "sandalsrocks",           // the boot line and `uname`
  user: "sandals",                // the prompt: user@host ~ $
  host: "rocks",
  tagline: "every site, one prompt.",

  SITES: [
    {n:"kitchen", url:"https://kitchen.example.com", d:"The family recipes.",                       gate:true},
    {n:"photos",  url:"https://photos.example.com",  d:"Albums from every trip.",                   gate:true},
    {n:"garden",  url:"https://garden.example.com",  d:"What's planted where, and when to water.",  gate:true},
    {n:"notes",   url:"https://notes.example.com",   d:"A private wiki.",                           gate:true},
    {n:"blog",    url:"https://blog.example.com",    d:"Writing, now and then."},
    {n:"shop",    url:"https://example.org",         d:"The craft shop.",                           to:"example.org"}
  ],
  ELSEWHERE: [
    {n:"forkthis", url:"https://forkthis.ai",                              d:"forkthis.ai: more projects like this one."},
    {n:"source",   url:"https://github.com/jclark2496/terminal-portal",   d:"The source: copy it and make it yours."}
  ]
};
