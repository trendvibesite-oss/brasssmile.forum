import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Breadcrumb from "@/components/Breadcrumb";
import FAQAccordion from "@/components/FAQAccordion";
import ArticleCard from "@/components/ArticleCard";
import { ARTICLES } from "@/data/articles";
import { constructMetadata, getArticleSchema, getFAQSchema, SITE_URL } from "@/lib/seo";

interface ArticleTableData {
  caption?: string;
  headers: string[];
  rows: string[][];
}

type ArticleContentBlockData =
  | { type: "paragraph"; text: string }
  | { type: "bullets"; items: string[] }
  | { type: "table"; table: ArticleTableData };

interface ArticleSubsectionData {
  id: string;
  h3: string;
  paragraphs: string[];
  bullets?: string[];
  blocks?: ArticleContentBlockData[];
}

interface ArticleSectionData {
  id: string;
  h2: string;
  paragraphs: string[];
  bullets?: string[];
  table?: ArticleTableData;
  blocks?: ArticleContentBlockData[];
  subsections?: ArticleSubsectionData[];
}

interface GeneratedBrassSmileData {
  slug: string;
  title: string;
  metaDescription: string;
  excerpt: string;
  categorySlug: string;
  categoryName: string;
  readingTime: string;
  publishedDate: string;
  modifiedDate: string;
  authorName: string;
  authorRole: string;
  imagePath: string;
  tocItems: Array<{ id: string; title: string }>;
  keyTakeaways: string[];
  introParagraphs: string[];
  sections: ArticleSectionData[];
  conclusion: { h2: string; paragraphs: string[] };
  faqs: Array<{ question: string; answer: string }>;
}

const DATA: GeneratedBrassSmileData = {"slug":"ghost-of-yotei","title":"ghost of yotei: the complete editorial guide to story, lore, gameplay, setting, and what makes it different","metaDescription":"ghost of yotei explained in depth: story, Atsu, Yōtei Six, Ainu lore, gameplay, PS5 performance, editions, and SEO-rich comparisons.","excerpt":"This editorial guide breaks down ghost of yotei beyond basic announcement coverage, combining lore, gameplay analysis, cultural context, and practical buyer insight. It is built to answer what the game is, why it matters, how it differs from Ghost of Tsushima, and what players should watch closely.","categorySlug":"tech","categoryName":"Tech","readingTime":"19 min read","publishedDate":"2026-12-11","modifiedDate":"2026-12-11","authorName":"BrassSmile Editorial Desk","authorRole":"Digital Publishing & Research Verification Team","imagePath":"/images/auto-ghost-of-yotei.webp","tocItems":[{"id":"introduction","title":"Introduction"},{"id":"ghost-of-yotei-at-a-glance-what-is-confirmed-and-what-is-still-speculation-1","title":"ghost of yotei at a glance: what is confirmed and what is still speculation"},{"id":"ghost-of-yotei-story-and-protagonist-why-atsu-changes-the-series-identity-2","title":"ghost of yotei story and protagonist: why Atsu changes the series identity"},{"id":"ghost-of-yotei-setting-ezo-mount-y-tei-and-frontier-japan-3","title":"ghost of yotei setting: Ezo, Mount Yōtei, and frontier Japan"},{"id":"ghost-of-yotei-and-cultural-depth-ainu-influence-onry-folklore-and-wolves-4","title":"ghost of yotei and cultural depth: Ainu influence, onryō folklore, and wolves"},{"id":"gameplay-expectations-combat-traversal-open-world-structure-and-player-freedom-5","title":"Gameplay expectations: combat, traversal, open-world structure, and player freedom"},{"id":"ghost-of-yotei-vs-ghost-of-tsushima-what-actually-needs-to-improve-6","title":"ghost of yotei vs Ghost of Tsushima: what actually needs to improve"},{"id":"technical-outlook-ps5-performance-audio-visual-design-and-possible-pro-enhancements-7","title":"Technical outlook: PS5 performance, audio-visual design, and possible Pro enhancements"},{"id":"editions-post-launch-support-and-community-interest-how-to-evaluate-the-broader-package-8","title":"Editions, post-launch support, and community interest: how to evaluate the broader package"},{"id":"why-ghost-of-yotei-has-major-seo-potential-as-a-topic-9","title":"Why ghost of yotei has major SEO potential as a topic"},{"id":"conclusion","title":"Conclusion: why ghost of yotei matters beyond sequel hype"},{"id":"frequently-asked-questions","title":"Frequently Asked Questions"}],"keyTakeaways":["ghost of yotei is positioned as a standalone successor spirit to Ghost of Tsushima, not just a simple continuation of Jin Sakai’s arc.","The game’s setting in early 1600s Ezo around Mount Yōtei gives it a distinct historical and cultural identity rooted in northern Japan.","Atsu’s revenge-driven journey, the Yōtei Six, and onryō-style symbolism appear central to the narrative’s emotional and thematic structure.","The biggest SEO-worthy entities around the game are Ainu culture, Mount Yōtei, feudal-era frontier politics, open-world exploration, and PS5-focused technical design.","Readers should separate confirmed details from fan speculation, especially around editions, multiplayer, expansion content, and release-window expectations."],"introParagraphs":["ghost of yotei immediately stands out because it does something many high-profile sequels avoid: it changes hero, geography, and emotional framing while still preserving the identity of the series. Instead of simply revisiting Tsushima or extending Jin Sakai’s storyline, the game shifts to Ezo, the historical region tied to modern Hokkaido, and places Mount Yōtei at the center of its atmosphere. That move is more than cosmetic. It signals a colder, harsher frontier world, a different political reality, and a wider cultural field that includes Ainu influences, Japanese folklore, and revenge-driven mythmaking.","The result is a title that already carries more semantic depth than a standard action-adventure release. Search interest around Atsu, the Yōtei Six, onryō themes, wolves, feudal Japan, and PlayStation 5 technical features shows that audiences are not only asking when the game arrives, but what the title actually means. That matters for ranking content well on Google. Articles that merely repeat release details miss the larger picture: why the setting matters, how the story may function, what separates this world from Tsushima, and which cultural entities are essential for understanding the project.","This guide is built to be more useful than surface-level announcement pieces. It combines confirmed information, careful interpretation, historical context, gameplay expectations, and practical buyer guidance. If you want one page that explains the premise, the likely mechanics, the folklore subtext, the PS5 angle, and the most important comparisons, this is the version designed to answer all of it clearly."],"sections":[{"id":"ghost-of-yotei-at-a-glance-what-is-confirmed-and-what-is-still-speculation-1","h2":"ghost of yotei at a glance: what is confirmed and what is still speculation","paragraphs":["The first thing serious readers need is a clean line between confirmed facts and fan extrapolation. Publicly discussed details establish that the game is a new entry from Sucker Punch, set in 1603 in Ezo, with a new protagonist named Atsu and a revenge-centered premise. It is designed as a standalone experience, meaning players do not need deep knowledge of Ghost of Tsushima to understand the story. The setting around Mount Yōtei is not incidental; it is part of the title’s identity and atmosphere.","What remains less certain are many of the finer points people frequently search for: the full antagonist roster, exact progression systems, mission structure, final combat revisions, and how large any post-launch roadmap may be. Search results often mix official information with speculative community posts, wishlist videos, and retail-page shorthand. A good editorial approach must distinguish those sources instead of presenting all claims as equally verified."],"blocks":[{"type":"paragraph","text":"The first thing serious readers need is a clean line between confirmed facts and fan extrapolation. Publicly discussed details establish that the game is a new entry from Sucker Punch, set in 1603 in Ezo, with a new protagonist named Atsu and a revenge-centered premise. It is designed as a standalone experience, meaning players do not need deep knowledge of Ghost of Tsushima to understand the story. The setting around Mount Yōtei is not incidental; it is part of the title’s identity and atmosphere."},{"type":"paragraph","text":"What remains less certain are many of the finer points people frequently search for: the full antagonist roster, exact progression systems, mission structure, final combat revisions, and how large any post-launch roadmap may be. Search results often mix official information with speculative community posts, wishlist videos, and retail-page shorthand. A good editorial approach must distinguish those sources instead of presenting all claims as equally verified."}],"subsections":[{"id":"ghost-of-yotei-quick-facts-1-1","h3":"ghost of yotei quick facts","paragraphs":["One reason this matters for SEO and reader trust is that searchers increasingly reward clarity over hype. If your article overstates rumors, it may get clicks once, but it will not become a stable resource. A better strategy is to say what is known, what is inferred, and why certain theories are plausible. That editorial discipline also helps a page earn richer semantic relevance around gaming journalism, franchise analysis, and historical game interpretation."],"blocks":[{"type":"table","table":{"headers":["Topic","What appears confirmed","What still needs caution"],"rows":[["Developer","Sucker Punch","None"],["Protagonist","Atsu","Full backstory details"],["Time period","1603","Scope of historical overlap"],["Setting","Ezo / northern Japan near Mount Yōtei","Exact map boundaries"],["Story frame","Revenge journey","Full motive chain, ending, side factions"],["Platform focus","PS5 era design","Exact performance modes and enhancements"]]}},{"type":"paragraph","text":"One reason this matters for SEO and reader trust is that searchers increasingly reward clarity over hype. If your article overstates rumors, it may get clicks once, but it will not become a stable resource. A better strategy is to say what is known, what is inferred, and why certain theories are plausible. That editorial discipline also helps a page earn richer semantic relevance around gaming journalism, franchise analysis, and historical game interpretation."}]}]},{"id":"ghost-of-yotei-story-and-protagonist-why-atsu-changes-the-series-identity-2","h2":"ghost of yotei story and protagonist: why Atsu changes the series identity","paragraphs":["Atsu is the clearest signal that this game is not trying to remake Jin Sakai with a new coat of paint. Her arc appears to revolve around vengeance, loss, and a long shadow cast by violence done to her family. That alone creates a different emotional geometry from Tsushima’s broader defense-of-homeland narrative. Revenge stories tend to be narrower, more personal, and more morally unstable. They also fit naturally with ghostly symbolism, where a warrior can become feared less as a political rebel and more as a haunting force.","This is where the title becomes especially interesting. In a literal sense, “ghost” in the series has always operated at the border of tactics, legend, and reputation. With Atsu, that idea may move closer to the language of haunting. If the narrative leans into onryō imagery, then the central character is not merely stealthy or mythic; she may be framed by the world as an avenger whose presence lingers like a curse. That gives the title emotional weight beyond branding. For further help reviewing independent web platforms and digital resources, check out our [[LINK|further help on realtor com|/realtor-com]] alongside this analysis."],"blocks":[{"type":"paragraph","text":"Atsu is the clearest signal that this game is not trying to remake Jin Sakai with a new coat of paint. Her arc appears to revolve around vengeance, loss, and a long shadow cast by violence done to her family. That alone creates a different emotional geometry from Tsushima’s broader defense-of-homeland narrative. Revenge stories tend to be narrower, more personal, and more morally unstable. They also fit naturally with ghostly symbolism, where a warrior can become feared less as a political rebel and more as a haunting force."},{"type":"paragraph","text":"This is where the title becomes especially interesting. In a literal sense, “ghost” in the series has always operated at the border of tactics, legend, and reputation. With Atsu, that idea may move closer to the language of haunting. If the narrative leans into onryō imagery, then the central character is not merely stealthy or mythic; she may be framed by the world as an avenger whose presence lingers like a curse. That gives the title emotional weight beyond branding. For further help reviewing independent web platforms and digital resources, check out our [[LINK|further help on realtor com|/realtor-com]] alongside this analysis."}],"subsections":[{"id":"ghost-of-yotei-and-atsu-s-revenge-arc-2-1","h3":"ghost of yotei and Atsu’s revenge arc","paragraphs":["A strong revenge narrative needs more than grief. It needs escalation, misdirection, and difficult choices. If Atsu is tracking the Yōtei Six or a similarly structured group of enemies, the story can combine episodic hunts with a larger psychological unraveling. Each target becomes both a gameplay objective and a narrative mirror, revealing different aspects of power, fear, class, frontier disorder, or betrayal.","That structure also solves a common open-world problem: how to keep free exploration tied to urgency. Rather than wandering for abstract collectibles, players can experience side stories, villages, survival encounters, and faction conflicts as pieces of a wider manhunt. The best version of this design would make every detour feel like intelligence gathering, alliance-building, or emotional residue from Atsu’s past."],"blocks":[{"type":"paragraph","text":"A strong revenge narrative needs more than grief. It needs escalation, misdirection, and difficult choices. If Atsu is tracking the Yōtei Six or a similarly structured group of enemies, the story can combine episodic hunts with a larger psychological unraveling. Each target becomes both a gameplay objective and a narrative mirror, revealing different aspects of power, fear, class, frontier disorder, or betrayal."},{"type":"paragraph","text":"That structure also solves a common open-world problem: how to keep free exploration tied to urgency. Rather than wandering for abstract collectibles, players can experience side stories, villages, survival encounters, and faction conflicts as pieces of a wider manhunt. The best version of this design would make every detour feel like intelligence gathering, alliance-building, or emotional residue from Atsu’s past."}]},{"id":"the-y-tei-six-as-narrative-engine-2-2","h3":"The Yōtei Six as narrative engine","paragraphs":["The Yōtei Six, if fully realized, could become one of the game’s defining entities in search and community discussion. A named enemy group gives the audience memorable anchors. It also creates opportunities for asymmetrical boss design, local legend-building, and region-specific storytelling. Instead of six interchangeable villains, the game would benefit if each figure embodies a different threat: military authority, criminal opportunism, spiritual terror, land exploitation, hired steel, or intimate betrayal.","From an editorial perspective, this matters because enemy groups often determine how memorable an open-world story feels months after launch. Players remember names, masks, hunting rituals, and signature duels. If the Yōtei Six are handled with care, they may become as searchable and discussable as the central protagonist."],"blocks":[{"type":"paragraph","text":"The Yōtei Six, if fully realized, could become one of the game’s defining entities in search and community discussion. A named enemy group gives the audience memorable anchors. It also creates opportunities for asymmetrical boss design, local legend-building, and region-specific storytelling. Instead of six interchangeable villains, the game would benefit if each figure embodies a different threat: military authority, criminal opportunism, spiritual terror, land exploitation, hired steel, or intimate betrayal."},{"type":"paragraph","text":"From an editorial perspective, this matters because enemy groups often determine how memorable an open-world story feels months after launch. Players remember names, masks, hunting rituals, and signature duels. If the Yōtei Six are handled with care, they may become as searchable and discussable as the central protagonist."}]}]},{"id":"ghost-of-yotei-setting-ezo-mount-y-tei-and-frontier-japan-3","h2":"ghost of yotei setting: Ezo, Mount Yōtei, and frontier Japan","paragraphs":["Setting is not background decoration here; it is one of the game’s strongest differentiators. Ezo in the early 1600s was not simply “another beautiful part of Japan.” It was a frontier zone shaped by distance, trade, Indigenous presence, contested authority, and a different climate from the warmer island landscapes many players associate with samurai fiction. That means colder visual palettes, rougher roads, denser wilderness, and more isolated human settlements.","Mount Yōtei gives the title an instantly recognizable geographic symbol. Often compared visually to Mount Fuji because of its symmetry, it carries a distinct northern identity. In a game context, a mountain like that is not just scenery. It can function as a directional landmark, an emotional beacon, a symbol of fate, or a mythic axis around which the narrative turns. Strong open-world design often relies on such landforms to help players orient themselves without constant UI dependence."],"blocks":[{"type":"paragraph","text":"Setting is not background decoration here; it is one of the game’s strongest differentiators. Ezo in the early 1600s was not simply “another beautiful part of Japan.” It was a frontier zone shaped by distance, trade, Indigenous presence, contested authority, and a different climate from the warmer island landscapes many players associate with samurai fiction. That means colder visual palettes, rougher roads, denser wilderness, and more isolated human settlements."},{"type":"paragraph","text":"Mount Yōtei gives the title an instantly recognizable geographic symbol. Often compared visually to Mount Fuji because of its symmetry, it carries a distinct northern identity. In a game context, a mountain like that is not just scenery. It can function as a directional landmark, an emotional beacon, a symbol of fate, or a mythic axis around which the narrative turns. Strong open-world design often relies on such landforms to help players orient themselves without constant UI dependence."}],"subsections":[{"id":"why-ezo-matters-more-than-a-map-change-3-1","h3":"Why Ezo matters more than a map change","paragraphs":["A move to Ezo allows the developers to explore themes of edge, distance, and lawlessness. Frontier stories generally ask different questions than invasion stories. Who controls the land? Who survives the winter? Which codes matter when state power is thin? How do local cultures resist or absorb outside rule? Those tensions naturally support a story about a roaming mercenary or avenger.","For players, that may translate into more environmental danger, more ambush-heavy encounters, and a stronger sense of solitary travel. It also creates room for settlements that feel economically and culturally distinct rather than uniform. In search terms, this is where entities like Hokkaido history, Matsumae power, Ainu presence, and Mount Yōtei setting become highly relevant."],"blocks":[{"type":"paragraph","text":"A move to Ezo allows the developers to explore themes of edge, distance, and lawlessness. Frontier stories generally ask different questions than invasion stories. Who controls the land? Who survives the winter? Which codes matter when state power is thin? How do local cultures resist or absorb outside rule? Those tensions naturally support a story about a roaming mercenary or avenger."},{"type":"paragraph","text":"For players, that may translate into more environmental danger, more ambush-heavy encounters, and a stronger sense of solitary travel. It also creates room for settlements that feel economically and culturally distinct rather than uniform. In search terms, this is where entities like Hokkaido history, Matsumae power, Ainu presence, and Mount Yōtei setting become highly relevant."}]},{"id":"regional-identity-comparison-table-3-2","h3":"Regional identity comparison table","paragraphs":[],"blocks":[{"type":"table","table":{"headers":["Element","Ghost of Tsushima frame","ghost of yotei frame"],"rows":[["Core geography","Island under invasion","Northern frontier region"],["Emotional tone","Defense, duty, transformation","Vengeance, haunting, pursuit"],["Natural identity","Coastal grasslands, shrines, war zones","Volcanic landmark, colder wilderness, frontier settlements"],["Political pressure","External military invasion","Internal disorder, local power struggles, edge-of-state dynamics"],["Cultural focus","Samurai resistance and occupation","Northern Japan, regional folklore, possible Ainu resonance"]]}}]}]},{"id":"ghost-of-yotei-and-cultural-depth-ainu-influence-onry-folklore-and-wolves-4","h2":"ghost of yotei and cultural depth: Ainu influence, onryō folklore, and wolves","paragraphs":["One reason this game has attracted unusually rich discussion is that its setting invites cultural nuance many action games only gesture toward. Any serious article on the subject should address Ainu culture carefully. Ezo was historically connected to Ainu communities, and if the game engages with the region authentically, visual motifs, ecological relationships, clothing cues, belief structures, language traces, or trade realities may all matter. The key is to avoid flattening that culture into “mystical wilderness flavor.”","The folklore dimension is equally important. Onryō, the figure of a vengeful spirit in Japanese storytelling, offers a powerful thematic lens for understanding Atsu’s possible legend. Whether the game uses that term directly or not, the emotional architecture fits: grief, unresolved violence, relentless return, and fear that exceeds ordinary human conflict. That does not mean the game must become supernatural. It means its human story may be framed through supernatural language."],"blocks":[{"type":"paragraph","text":"One reason this game has attracted unusually rich discussion is that its setting invites cultural nuance many action games only gesture toward. Any serious article on the subject should address Ainu culture carefully. Ezo was historically connected to Ainu communities, and if the game engages with the region authentically, visual motifs, ecological relationships, clothing cues, belief structures, language traces, or trade realities may all matter. The key is to avoid flattening that culture into “mystical wilderness flavor.”"},{"type":"paragraph","text":"The folklore dimension is equally important. Onryō, the figure of a vengeful spirit in Japanese storytelling, offers a powerful thematic lens for understanding Atsu’s possible legend. Whether the game uses that term directly or not, the emotional architecture fits: grief, unresolved violence, relentless return, and fear that exceeds ordinary human conflict. That does not mean the game must become supernatural. It means its human story may be framed through supernatural language."}],"subsections":[{"id":"ghost-of-yotei-through-the-lens-of-onry-symbolism-4-1","h3":"ghost of yotei through the lens of onryō symbolism","paragraphs":["If villagers, enemies, or rumor networks begin describing Atsu in ghostlike terms, the title gains layered meaning. She is still physically present, still a fighter, still mortal. But in social imagination she becomes something larger, less containable, and less explainable. That technique can intensify stealth gameplay and narrative reputation systems without requiring literal fantasy mechanics.","It also gives writers a way to explore trauma without melodrama. A person consumed by vengeance often appears changed to others, unrecognizable even before the body is gone. Onryō imagery lets the story express that psychological transformation in culturally resonant terms."],"blocks":[{"type":"paragraph","text":"If villagers, enemies, or rumor networks begin describing Atsu in ghostlike terms, the title gains layered meaning. She is still physically present, still a fighter, still mortal. But in social imagination she becomes something larger, less containable, and less explainable. That technique can intensify stealth gameplay and narrative reputation systems without requiring literal fantasy mechanics."},{"type":"paragraph","text":"It also gives writers a way to explore trauma without melodrama. A person consumed by vengeance often appears changed to others, unrecognizable even before the body is gone. Onryō imagery lets the story express that psychological transformation in culturally resonant terms."}]},{"id":"wolves-wilderness-and-symbolic-reading-4-2","h3":"Wolves, wilderness, and symbolic reading","paragraphs":["Wolves in Japanese and broader northern folklore contexts can signify guidance, danger, solitude, instinct, and untamed spaces. If wolves appear in this game’s iconography, trailers, or encounter design, they may serve more than a decorative role. They can reflect Atsu’s relationship to the land: feared, adaptive, solitary, and impossible to domesticate.","For players and analysts, the strongest reading is not “wolf equals cool companion.” It is that animal symbolism may help define the game’s atmosphere. When a title is centered on harsh terrain and revenge, fauna often become part of the emotional language of survival."],"blocks":[{"type":"paragraph","text":"Wolves in Japanese and broader northern folklore contexts can signify guidance, danger, solitude, instinct, and untamed spaces. If wolves appear in this game’s iconography, trailers, or encounter design, they may serve more than a decorative role. They can reflect Atsu’s relationship to the land: feared, adaptive, solitary, and impossible to domesticate."},{"type":"paragraph","text":"For players and analysts, the strongest reading is not “wolf equals cool companion.” It is that animal symbolism may help define the game’s atmosphere. When a title is centered on harsh terrain and revenge, fauna often become part of the emotional language of survival."}]}]},{"id":"gameplay-expectations-combat-traversal-open-world-structure-and-player-freedom-5","h2":"Gameplay expectations: combat, traversal, open-world structure, and player freedom","paragraphs":["The series identity depends heavily on elegant sword combat, fluid movement, and an open-world philosophy that favors visual navigation over map clutter. Any successor must preserve those pillars while improving encounter variety and environmental interaction. The likely challenge is balance. If the game adds too much complexity, it risks losing readability. If it changes too little, it may feel like a northern reskin instead of a meaningful evolution.","Atsu’s journey suggests a more predatory structure than Jin’s. That could support investigation loops, region-based target tracking, witness interviews, camp infiltration, duel escalations, and layered bounty-style progression. Ideally, each enemy hunt should feel distinct in terrain, tactics, and moral tension. A frontier setting also creates opportunities for weather pressure, survival textures, and horseback or on-foot traversal choices that feel more consequential."],"blocks":[{"type":"paragraph","text":"The series identity depends heavily on elegant sword combat, fluid movement, and an open-world philosophy that favors visual navigation over map clutter. Any successor must preserve those pillars while improving encounter variety and environmental interaction. The likely challenge is balance. If the game adds too much complexity, it risks losing readability. If it changes too little, it may feel like a northern reskin instead of a meaningful evolution."},{"type":"paragraph","text":"Atsu’s journey suggests a more predatory structure than Jin’s. That could support investigation loops, region-based target tracking, witness interviews, camp infiltration, duel escalations, and layered bounty-style progression. Ideally, each enemy hunt should feel distinct in terrain, tactics, and moral tension. A frontier setting also creates opportunities for weather pressure, survival textures, and horseback or on-foot traversal choices that feel more consequential."}],"subsections":[{"id":"combat-evolution-players-should-watch-5-1","h3":"Combat evolution players should watch","paragraphs":["The best improvements would likely focus on responsiveness, enemy archetype differentiation, and environmental context. Snow, mud, forests, ravines, and volcanic areas can all change how combat reads. If stealth remains central, line-of-sight design and sound masking could become even more sophisticated than before.","Players should also watch for these likely advancement areas:"],"bullets":["More reactive enemy AI during pursuit and search","Better integration of ranged threats and terrain hazards","Expanded duel presentation with stronger narrative stakes","Cleaner stance or weapon-switch logic, if retained","More meaningful side activities tied to skill growth or story context"],"blocks":[{"type":"paragraph","text":"The best improvements would likely focus on responsiveness, enemy archetype differentiation, and environmental context. Snow, mud, forests, ravines, and volcanic areas can all change how combat reads. If stealth remains central, line-of-sight design and sound masking could become even more sophisticated than before."},{"type":"paragraph","text":"Players should also watch for these likely advancement areas:"},{"type":"bullets","items":["More reactive enemy AI during pursuit and search","Better integration of ranged threats and terrain hazards","Expanded duel presentation with stronger narrative stakes","Cleaner stance or weapon-switch logic, if retained","More meaningful side activities tied to skill growth or story context"]}]},{"id":"gameplay-priorities-comparison-table-5-2","h3":"Gameplay priorities comparison table","paragraphs":[],"blocks":[{"type":"table","table":{"headers":["System","What players expect","What would make it stand out"],"rows":[["Sword combat","Tight timing, lethal duels","Better enemy variety and terrain impact"],["Stealth","Clean infiltration and fear tactics","Rumor/reputation consequences tied to Atsu’s legend"],["Exploration","Minimal UI, scenic navigation","Strong regional storytelling in every biome"],["Side content","Character tales and activities","Hunts that deepen the revenge plot"],["Progression","Gear and technique upgrades","Narrative-justified growth rather than checklist unlocks"]]}}]}]},{"id":"ghost-of-yotei-vs-ghost-of-tsushima-what-actually-needs-to-improve-6","h2":"ghost of yotei vs Ghost of Tsushima: what actually needs to improve","paragraphs":["A lot of comparison content gets lazy here. It usually says the new game has “better graphics, new hero, new map,” then stops. That is not enough. To justify its existence artistically, ghost of yotei needs to improve in three specific areas: mission diversity, side-content consequence, and emotional unpredictability. Tsushima excelled at atmosphere and combat, but some players felt the open world occasionally settled into elegant repetition.","Atsu’s story creates an opening to fix that. Revenge narratives are naturally modular, which means each target, region, and ally can reshape pacing. The game does not need to abandon meditative exploration; it needs stronger cause-and-effect between what players do and how the world responds. If settlements talk about the protagonist differently, enemies adapt, or side stories alter available routes and loyalties, the sequel formula becomes more alive. If you want additional context on how multi-topic digital guides compare, read the [[LINK|modo us Review details here|/modo-us]] before making your final decision."],"blocks":[{"type":"paragraph","text":"A lot of comparison content gets lazy here. It usually says the new game has “better graphics, new hero, new map,” then stops. That is not enough. To justify its existence artistically, ghost of yotei needs to improve in three specific areas: mission diversity, side-content consequence, and emotional unpredictability. Tsushima excelled at atmosphere and combat, but some players felt the open world occasionally settled into elegant repetition."},{"type":"paragraph","text":"Atsu’s story creates an opening to fix that. Revenge narratives are naturally modular, which means each target, region, and ally can reshape pacing. The game does not need to abandon meditative exploration; it needs stronger cause-and-effect between what players do and how the world responds. If settlements talk about the protagonist differently, enemies adapt, or side stories alter available routes and loyalties, the sequel formula becomes more alive. If you want additional context on how multi-topic digital guides compare, read the [[LINK|modo us Review details here|/modo-us]] before making your final decision."}],"subsections":[{"id":"ghost-of-yotei-compared-with-franchise-expectations-6-1","h3":"ghost of yotei compared with franchise expectations","paragraphs":["There is also a tonal challenge. Tsushima balanced beauty with tragedy. The new title appears darker, lonelier, and more intimate. That can be a strength if the writing avoids one-note grimness. The ideal version would preserve moments of stillness, humor, and human tenderness, because revenge stories become flat when every beat is clenched and severe.","From an SEO and editorial angle, comparison works best when it is practical. Readers want to know not only whether the game is “different,” but how that difference affects play. The strongest answer is this: expect a more personal manhunt, a more region-specific cultural identity, and a stronger emphasis on frontier unease over wartime heroism."],"blocks":[{"type":"paragraph","text":"There is also a tonal challenge. Tsushima balanced beauty with tragedy. The new title appears darker, lonelier, and more intimate. That can be a strength if the writing avoids one-note grimness. The ideal version would preserve moments of stillness, humor, and human tenderness, because revenge stories become flat when every beat is clenched and severe."},{"type":"paragraph","text":"From an SEO and editorial angle, comparison works best when it is practical. Readers want to know not only whether the game is “different,” but how that difference affects play. The strongest answer is this: expect a more personal manhunt, a more region-specific cultural identity, and a stronger emphasis on frontier unease over wartime heroism."}]}]},{"id":"technical-outlook-ps5-performance-audio-visual-design-and-possible-pro-enhancements-7","h2":"Technical outlook: PS5 performance, audio-visual design, and possible Pro enhancements","paragraphs":["This title is also important as a native current-generation showcase. PS5-first design should allow denser environments, faster transitions, better draw distances, richer weather simulation, and more convincing surface detail across snow, rock, cloth, and vegetation. In a mountain-and-frontier setting, environmental fidelity is not cosmetic. It determines how believable traversal, weather, and danger feel from one valley to the next.","Audio may matter just as much as resolution. Northern wind, distant wildlife, muffled footsteps, armor movement, and sparse musical framing can sharpen tension more effectively than constant score-driven drama. If the game uses 3D audio intelligently, tracking threats and sensing open space could become central to immersion. This is especially relevant for stealth and wilderness navigation."],"blocks":[{"type":"paragraph","text":"This title is also important as a native current-generation showcase. PS5-first design should allow denser environments, faster transitions, better draw distances, richer weather simulation, and more convincing surface detail across snow, rock, cloth, and vegetation. In a mountain-and-frontier setting, environmental fidelity is not cosmetic. It determines how believable traversal, weather, and danger feel from one valley to the next."},{"type":"paragraph","text":"Audio may matter just as much as resolution. Northern wind, distant wildlife, muffled footsteps, armor movement, and sparse musical framing can sharpen tension more effectively than constant score-driven drama. If the game uses 3D audio intelligently, tracking threats and sensing open space could become central to immersion. This is especially relevant for stealth and wilderness navigation."}],"subsections":[{"id":"what-to-watch-in-reviews-and-previews-7-1","h3":"What to watch in reviews and previews","paragraphs":["When hands-on previews or final reviews appear, readers should check for more than “4K” and “performance mode.” The better questions are:","If enhanced hardware support enters the conversation, the real value will be consistency and clarity, not marketing labels. A stable image, strong lighting, and smooth action matter far more than inflated technical buzzwords."],"bullets":["Does image quality hold up in dense forests, storms, and combat chaos?","Are loading transitions effectively invisible during fast travel or death resets?","Does haptic feedback add information or only vibration noise?","Is the frame rate stable during major encounters?","Do visual modes meaningfully differ, or is one clearly superior?"],"blocks":[{"type":"paragraph","text":"When hands-on previews or final reviews appear, readers should check for more than “4K” and “performance mode.” The better questions are:"},{"type":"bullets","items":["Does image quality hold up in dense forests, storms, and combat chaos?","Are loading transitions effectively invisible during fast travel or death resets?","Does haptic feedback add information or only vibration noise?","Is the frame rate stable during major encounters?","Do visual modes meaningfully differ, or is one clearly superior?"]},{"type":"paragraph","text":"If enhanced hardware support enters the conversation, the real value will be consistency and clarity, not marketing labels. A stable image, strong lighting, and smooth action matter far more than inflated technical buzzwords."}]}]},{"id":"editions-post-launch-support-and-community-interest-how-to-evaluate-the-broader-package-8","h2":"Editions, post-launch support, and community interest: how to evaluate the broader package","paragraphs":["Modern premium games are judged not only on launch quality but also on their edition structure, content roadmap, and long-tail support. Searchers often look for terms such as complete edition, expansion, survival mode, legends multiplayer, and New Game Plus long before full details are settled. That creates confusion, especially when older franchise features are assumed to return automatically. Readers should treat every edition-related claim cautiously until it is presented in official product language.","That said, there are reasonable expectations. A major PlayStation action title may eventually receive cosmetic bonuses, collector incentives, quality-of-life patches, difficulty tuning, accessibility refinements, and perhaps larger content drops. If multiplayer or a Legends-style component appears again, it would likely need a distinct identity suited to the harsher northern tone rather than simple repetition of the previous formula."],"blocks":[{"type":"paragraph","text":"Modern premium games are judged not only on launch quality but also on their edition structure, content roadmap, and long-tail support. Searchers often look for terms such as complete edition, expansion, survival mode, legends multiplayer, and New Game Plus long before full details are settled. That creates confusion, especially when older franchise features are assumed to return automatically. Readers should treat every edition-related claim cautiously until it is presented in official product language."},{"type":"paragraph","text":"That said, there are reasonable expectations. A major PlayStation action title may eventually receive cosmetic bonuses, collector incentives, quality-of-life patches, difficulty tuning, accessibility refinements, and perhaps larger content drops. If multiplayer or a Legends-style component appears again, it would likely need a distinct identity suited to the harsher northern tone rather than simple repetition of the previous formula."}],"subsections":[{"id":"how-players-should-judge-value-8-1","h3":"How players should judge value","paragraphs":["The smartest buying approach is to separate launch essentials from later extras. Ask these questions before paying for premium editions:","Community reception will likely turn on whether the game feels complete at release. A polished standalone experience with a strong ending always ages better than a thin launch propped up by roadmap promises. For Google visibility and reader trust, this is an important distinction to state plainly."],"bullets":["Is the base game clearly substantial on its own?","Are bonuses cosmetic, early unlocks, or genuinely new story content?","Is any multiplayer component central or optional?","Does post-launch support improve accessibility and replay value?","Are edition labels creating urgency without clear benefits?"],"blocks":[{"type":"paragraph","text":"The smartest buying approach is to separate launch essentials from later extras. Ask these questions before paying for premium editions:"},{"type":"bullets","items":["Is the base game clearly substantial on its own?","Are bonuses cosmetic, early unlocks, or genuinely new story content?","Is any multiplayer component central or optional?","Does post-launch support improve accessibility and replay value?","Are edition labels creating urgency without clear benefits?"]},{"type":"paragraph","text":"Community reception will likely turn on whether the game feels complete at release. A polished standalone experience with a strong ending always ages better than a thin launch propped up by roadmap promises. For Google visibility and reader trust, this is an important distinction to state plainly."}]}]},{"id":"why-ghost-of-yotei-has-major-seo-potential-as-a-topic-9","h2":"Why ghost of yotei has major SEO potential as a topic","paragraphs":["From a semantic SEO standpoint, this is an unusually rich keyword because it sits at the intersection of gaming news, Japanese history, folklore, PlayStation hardware, open-world design, and franchise comparison. Many ranking pages cover only one lane. Some explain the announcement. Others explain the name. Others focus on editions. A top-performing article needs entity breadth without becoming messy or repetitive.","That means naturally integrating related concepts such as Atsu, Mount Yōtei, Ezo, Hokkaido, Ainu culture, onryō, wolves, revenge narrative, Yōtei Six, Sucker Punch, PS5 enhancements, Ghost of Tsushima comparison, and feudal Japan. The goal is not keyword stuffing. It is topical completeness. Google increasingly rewards pages that answer adjacent questions a searcher is likely to ask next."],"blocks":[{"type":"paragraph","text":"From a semantic SEO standpoint, this is an unusually rich keyword because it sits at the intersection of gaming news, Japanese history, folklore, PlayStation hardware, open-world design, and franchise comparison. Many ranking pages cover only one lane. Some explain the announcement. Others explain the name. Others focus on editions. A top-performing article needs entity breadth without becoming messy or repetitive."},{"type":"paragraph","text":"That means naturally integrating related concepts such as Atsu, Mount Yōtei, Ezo, Hokkaido, Ainu culture, onryō, wolves, revenge narrative, Yōtei Six, Sucker Punch, PS5 enhancements, Ghost of Tsushima comparison, and feudal Japan. The goal is not keyword stuffing. It is topical completeness. Google increasingly rewards pages that answer adjacent questions a searcher is likely to ask next."}],"subsections":[{"id":"content-angles-that-outperform-thin-competitor-pages-9-1","h3":"Content angles that outperform thin competitor pages","paragraphs":["If you want this topic to rank and stay stable, include:","That editorial mix gives the page both depth and utility. It serves curious newcomers, returning franchise fans, and searchers trying to decide whether the game is worth following, preordering, or understanding on a cultural level."],"bullets":["Clear confirmed-versus-speculative labeling","A strong explanation of the title’s meaning","Historical context around Ezo and Mount Yōtei","Cultural nuance around Ainu presence and onryō symbolism","Practical gameplay expectations rather than vague hype","Honest comparison with Ghost of Tsushima","Buyer-focused advice on editions and platform performance"],"blocks":[{"type":"paragraph","text":"If you want this topic to rank and stay stable, include:"},{"type":"bullets","items":["Clear confirmed-versus-speculative labeling","A strong explanation of the title’s meaning","Historical context around Ezo and Mount Yōtei","Cultural nuance around Ainu presence and onryō symbolism","Practical gameplay expectations rather than vague hype","Honest comparison with Ghost of Tsushima","Buyer-focused advice on editions and platform performance"]},{"type":"paragraph","text":"That editorial mix gives the page both depth and utility. It serves curious newcomers, returning franchise fans, and searchers trying to decide whether the game is worth following, preordering, or understanding on a cultural level."}]}]}],"conclusion":{"h2":"Conclusion: why ghost of yotei matters beyond sequel hype","paragraphs":["ghost of yotei already looks more interesting than the average prestige sequel because it changes the variables that actually matter: protagonist, region, emotional logic, and historical texture. By centering Atsu in Ezo around Mount Yōtei, the game shifts from island defense to haunted pursuit, from wartime resistance to frontier revenge. That gives it a chance to deepen the “ghost” idea from a combat persona into a true thematic identity.","What will determine whether ghost of yotei becomes great, not just anticipated, is execution. The story needs layered antagonists. The cultural material needs care rather than aesthetic borrowing. The open world must feel authored, not merely expansive. And the PS5 technology should support atmosphere and clarity rather than exist as marketing garnish. If those pieces come together, this could be one of the rare follow-ups that respects its predecessor without living in its shadow.","For readers, players, and publishers watching search trends, ghost of yotei is more than a title reveal. It is a convergence point for samurai fiction, northern Japan history, folklore symbolism, and premium action design. That is exactly why it has become one of the most compelling game topics to analyze in depth."]},"faqs":[{"question":"1. What is ghost of yotei about?","answer":"ghost of yotei is a standalone action-adventure game centered on a new protagonist, Atsu, in early 1600s Ezo. The story appears to revolve around revenge, personal loss, and a hunt tied to a group often discussed as the Yōtei Six. It carries the spirit of Ghost of Tsushima while shifting to a darker, more frontier-driven setting and tone."},{"question":"2. Is ghost of yotei a direct sequel to Ghost of Tsushima?","answer":"It is better understood as a franchise successor rather than a direct character continuation. The game keeps key pillars such as feudal Japanese setting, wandering-warrior identity, and cinematic combat, but it introduces a new lead, new region, and new historical context. That means newcomers should be able to start here without confusion."},{"question":"3. Who is Atsu in ghost of yotei?","answer":"Atsu is the new central warrior figure and one of the most important entities associated with the game. Publicly discussed details frame her as a haunted, revenge-driven protagonist whose family tragedy sets the plot in motion. Her role seems designed to create a more intimate and emotionally volatile story than a large-scale war campaign."},{"question":"4. Where is ghost of yotei set?","answer":"The game is set in Ezo, the historical region associated with present-day Hokkaido, near Mount Yōtei. This northern setting matters because it suggests colder climates, frontier pressures, and different cultural influences than Tsushima. It is one of the clearest reasons the title feels distinct from its predecessor."},{"question":"5. What does the name ghost of yotei mean?","answer":"The title combines “ghost,” suggesting legend, fear, haunting, or vengeance, with “Yōtei,” referring to Mount Yōtei and the surrounding regional identity. Together, the phrase implies more than a location tag. It evokes a warrior whose presence becomes mythic, feared, and tied to a specific landscape shaped by memory and violence."},{"question":"6. Will I need to play Ghost of Tsushima first?","answer":"Probably not. Everything publicly suggested points to a standalone structure with a new protagonist and self-contained story. Playing Ghost of Tsushima may help you appreciate the design lineage, combat philosophy, and tonal roots of the series, but it should not be a prerequisite for understanding Atsu’s journey or the Ezo setting."},{"question":"7. What are the Yōtei Six?","answer":"The Yōtei Six appears to be the name associated with a central antagonist group or hunt structure in discussions around the game. While full official details may still be limited, the concept suggests multiple major enemies tied to Atsu’s revenge arc. If realized well, they could shape the game’s pacing, regional storytelling, and boss encounters."},{"question":"8. Does ghost of yotei include Ainu culture?","answer":"The setting strongly invites Ainu cultural context because Ezo is historically connected to Ainu communities. However, readers should be careful not to assume every fan theory is confirmed. The best expectation is that regional culture, ecology, and frontier history may influence the game’s worldbuilding, and those elements should be assessed thoughtfully when more details emerge."},{"question":"9. How is ghost of yotei different from Ghost of Tsushima?","answer":"The main differences are setting, protagonist, and emotional focus. Tsushima emphasized invasion, duty, and transformation under war. This game appears to lean into vengeance, haunting reputation, and northern frontier instability. If it also improves mission variety, side-content consequence, and enemy design, the difference will be meaningful rather than superficial."},{"question":"10. What should players watch for before buying?","answer":"Focus on verified story scope, combat changes, performance quality, accessibility features, and whether the base edition feels complete. Avoid buying purely on rumor about expansions or multiplayer. The smartest approach is to wait for clear breakdowns of content, technical stability, and how effectively the game uses its Ezo setting and Atsu’s revenge arc."}]};

export const metadata: Metadata = constructMetadata({
  title: DATA.title,
  description: DATA.metaDescription,
  canonicalPath: `/${DATA.slug}`,
  type: "article",
  publishedTime: `${DATA.publishedDate}T00:00:00Z`,
  modifiedTime: `${DATA.modifiedDate}T00:00:00Z`,
  authorName: DATA.authorName,
});

function renderTableBlock(table: ArticleTableData, key: string | number) {
  return (
    <div key={key} className="overflow-x-auto my-6 rounded-xl border border-slate-200 bg-white shadow-sm">
      <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
        <thead className="bg-amber-900 text-white font-semibold">
          <tr>
            {table.headers.map((h, idx) => (
              <th key={idx} scope="col" className="px-4 py-3.5 sm:px-6">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 bg-white">
          {table.rows.map((row, rIdx) => (
            <tr key={rIdx} className={rIdx % 2 === 1 ? "bg-slate-50/50" : ""}>
              {row.map((cell, cIdx) => (
                <td key={cIdx} className="px-4 py-3 sm:px-6 text-slate-700">{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function renderRichText(text: string): React.ReactNode {
  const tokenRx = /\[\[LINK\|([^|]+)\|([^\]]+)\]\]/g;
  const nodes: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let keyIdx = 0;

  while ((match = tokenRx.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }
    nodes.push(
      <Link
        key={`lnk-${keyIdx++}`}
        href={match[2]}
        className="font-semibold text-amber-800 underline hover:text-amber-900"
      >
        {match[1]}
      </Link>
    );
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }
  return nodes.length > 0 ? nodes : text;
}

function renderContentBlocks(
  blocks: ArticleContentBlockData[] | undefined,
  fallbackParagraphs: string[],
  fallbackBullets?: string[],
  fallbackTable?: ArticleTableData
) {
  if (blocks && blocks.length > 0) {
    return blocks.map((block, bIdx) => {
      if (block.type === "paragraph") {
        return <p key={bIdx}>{renderRichText(block.text)}</p>;
      }
      if (block.type === "bullets" && block.items.length > 0) {
        return (
          <ul key={bIdx} className="list-disc pl-5 space-y-1.5 text-slate-700 marker:text-amber-900">
            {block.items.map((item, iIdx) => (
              <li key={iIdx}>{renderRichText(item)}</li>
            ))}
          </ul>
        );
      }
      if (block.type === "table") {
        return renderTableBlock(block.table, bIdx);
      }
      return null;
    });
  }

  return (
    <>
      {fallbackParagraphs.map((p, idx) => (
        <p key={`p-${idx}`}>{renderRichText(p)}</p>
      ))}
      {fallbackBullets && fallbackBullets.length > 0 && (
        <ul className="list-disc pl-5 space-y-1.5 text-slate-700 marker:text-amber-900">
          {fallbackBullets.map((b, idx) => (
            <li key={idx}>{renderRichText(b)}</li>
          ))}
        </ul>
      )}
      {fallbackTable && renderTableBlock(fallbackTable, "fallback-table")}
    </>
  );
}

export default function GeneratedBrassSmileArticlePage() {
  const articleUrl = `${SITE_URL}/${DATA.slug}`;

  const articleSchema = getArticleSchema({
    title: DATA.title,
    description: DATA.metaDescription,
    url: articleUrl,
    publishedDate: DATA.publishedDate,
    modifiedDate: DATA.modifiedDate,
    authorName: DATA.authorName,
  });

  const faqSchema = DATA.faqs.length > 0 ? getFAQSchema(DATA.faqs) : null;
  const relatedArticles = ARTICLES.filter((a) => a.slug !== DATA.slug).slice(0, 2);

  return (
    <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8 space-y-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}

      <Breadcrumb
        items={[
          { label: DATA.categoryName, href: `/${DATA.categorySlug}` },
          { label: DATA.title, href: `/${DATA.slug}` },
        ]}
      />

      <header className="space-y-5 border-b border-slate-200 pb-8">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <Link
            href={`/${DATA.categorySlug}`}
            className="rounded-full bg-amber-50 px-3 py-1 font-semibold text-amber-900 border border-amber-300 hover:bg-amber-100 transition-colors"
          >
            {DATA.categoryName}
          </Link>
          <span className="text-slate-400">&bull;</span>
          <span className="font-mono text-slate-500">{DATA.readingTime}</span>
        </div>

        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl leading-tight">
          {DATA.title}
        </h1>

        <p className="text-lg text-slate-600 leading-relaxed font-normal">
          {DATA.excerpt}
        </p>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2 text-xs">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-900 text-amber-100 font-bold text-sm">
              BS
            </div>
            <div>
              <p className="font-semibold text-slate-900">{DATA.authorName}</p>
              <p className="text-[11px] text-slate-500">{DATA.authorRole}</p>
            </div>
          </div>
          <div className="flex items-center gap-4 text-slate-500 font-mono">
            <span>Published: <time dateTime={DATA.publishedDate}>{DATA.publishedDate}</time></span>
            <span>Updated: <time dateTime={DATA.modifiedDate}>{DATA.modifiedDate}</time></span>
          </div>
        </div>
      </header>

      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-amber-950/10 bg-slate-900 shadow-md">
        <Image
          src={DATA.imagePath}
          alt={DATA.title}
          fill
          priority
          unoptimized
          sizes="(max-width: 768px) 100vw, 800px"
          className="object-cover"
        />
      </div>

      {DATA.keyTakeaways.length > 0 && (
        <section className="rounded-2xl border border-amber-200 bg-amber-50/60 p-6 shadow-sm">
          <h2 className="text-sm font-bold uppercase tracking-wider text-amber-900 mb-3">
            Key Takeaways &amp; Summary
          </h2>
          <ul className="space-y-2 text-sm text-slate-700">
            {DATA.keyTakeaways.map((takeaway, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span className="text-amber-800 font-bold shrink-0 mt-0.5">&bull;</span>
                <span>{takeaway}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <nav className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 shadow-sm">
        <h2 className="text-base font-bold text-slate-900 mb-4 tracking-tight">Table of Contents</h2>
        <ol className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-slate-600">
          {DATA.tocItems.map((item, idx) => (
            <li key={item.id} className="flex items-baseline gap-2">
              <span className="font-mono text-xs text-amber-900 font-bold">{idx + 1}.</span>
              <a href={`#${item.id}`} className="hover:text-amber-900 hover:underline transition-colors">
                {item.title}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <div className="prose prose-slate max-w-none space-y-8 text-slate-800 leading-relaxed">
        <section id="introduction" className="space-y-4 scroll-mt-24">
          {DATA.introParagraphs.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </section>

        {DATA.sections.map((sec) => (
          <section key={sec.id} id={sec.id} className="space-y-4 pt-6 border-t border-slate-200 scroll-mt-24">
            <h2 className="text-2xl font-bold text-slate-900 tracking-tight">{sec.h2}</h2>
            {renderContentBlocks(sec.blocks, sec.paragraphs, sec.bullets, sec.table)}
            {sec.subsections &&
              sec.subsections.map((sub) => (
                <div key={sub.id} id={sub.id} className="space-y-3 pt-4 scroll-mt-24">
                  <h3 className="text-xl font-bold text-slate-900 tracking-tight">{sub.h3}</h3>
                  {renderContentBlocks(sub.blocks, sub.paragraphs, sub.bullets)}
                </div>
              ))}
          </section>
        ))}

        <section id="conclusion" className="space-y-4 pt-6 border-t border-slate-200 scroll-mt-24">
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">{DATA.conclusion.h2}</h2>
          {DATA.conclusion.paragraphs.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </section>
      </div>

      {DATA.faqs.length > 0 && (
        <section id="frequently-asked-questions" className="space-y-5 border-t border-slate-200 pt-8 scroll-mt-24">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900">Frequently Asked Questions</h2>
          <FAQAccordion items={DATA.faqs} idPrefix={`article-${DATA.slug}`} />
        </section>
      )}

      {relatedArticles.length > 0 && (
        <section className="space-y-6 border-t border-slate-200 pt-10">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900">Related Guides in BrassSmile</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {relatedArticles.map((rel) => (
              <ArticleCard key={rel.slug} article={rel} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
