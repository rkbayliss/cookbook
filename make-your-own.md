---
layout: about.njk
permalink: /make-your-own/
title: Make Your Own Cookbook
articleClass: guide
---

<!--
How we made this cookbook, for anyone who wants to make one for their own family.
Each "## " heading is a section; an empty section isn't shown.
-->

## AI disclaimer

We did use claude to generate this website and to write this page! But the recipes and notes are all real notes from our friends and family.

## Why it's built this way

Every recipe in this book is a plain text file. Not a database, not an app, not a document locked inside one program: one small Markdown (`.md`) file per recipe, with a few labeled lines at the top and the recipe written underneath in ordinary text. That turned out to be the most important decision we made.

Markdown is about as flexible and as lasting as a format gets. You can open it in any text editor on any computer, read it without any software at all, and it will still open in fifty years. And because the whole cookbook is just a folder of these files, anyone who wants to make their own can copy ours, swap in their recipes, and have a website and a printed book of their own.

The hardest part of any family recipe project isn't the website; it's turning a shoebox of index cards, emails, texts, photos of handwritten pages, and someone's memory into **structured data**: the same headings, the same labels, ingredients as a list and steps in order, every time. That is exactly the kind of patient, careful work AI is very good at. We give Claude a photo of a card, a PDF, or a message from my mom, and it files it in the right format, in the right place, keeping her words as they are.

## The structure of this website

Each recipe is its own markdown (.md) file. This is a super lightweight formatting style which lets you flexibly share the recipes within your own site, between sites, and in a .pdf format if you so desire. It also means if you decide to stop hosting the website, you can keep the recipes handy and reformat them later if you desire.

We (currently) store the whole thing on github where Rod and Katherine can both contribute.

- **The home page** is the table of contents. **The Recipe Box** holds the food we actually cook, by section; **The Archive** holds dishes from the family's history that were made and written down but aren't part of our everyday cooking. You can search by name, cook, or ingredient, and narrow it to one kitchen.
- **Each recipe** has its own page, made to cook from on a phone: tap ingredients to cross them off, keep the screen awake, print it.
- **Section forewords**: some section titles, like Magnificent Cakes, open a page about why that section matters to us.
- **About**, **the Pantry** (what we always keep on hand and the equipment we love), and this page are simple text pages.
- **The PDFs**: the whole book, or one kitchen at a time, ready to print and bind. You can also choose any handful of recipes to print.
- **The design guide**, linked at the bottom of every page, shows every layout and piece of the site.

## Gathering the recipes

Every time you or a loved one cooks something, keep your laptop open and take notes! My dad did so much of the hard work here.

## How a recipe page is laid out

Every recipe follows the same order, so they all read alike:

1. **The title**, who it's from, and where it came from (another cookbook or a website, linked).
2. **The main photo** of the dish.
3. **Descriptions**: any number of signed notes, like "From Katherine" or "From Marguerite". Each can be written plainly or set like a note tucked into the book. If the recipe came from the 2012 family cookbook, Bill's original description is kept word for word, beside a photo of the original recipe card when we have one.
4. **Ingredients & Equipment**, equipment first.
5. **Preparation**: numbered steps, each starting with a short bold lead-in, with photos placed at the step they show.
6. **Notes**: tips, and dated notes from particular times we made it ("Thanksgiving 2026: brined 48 hours, too salty"). New notes are added at the end and old ones are never deleted; they're the family's history of the dish.
7. **Gallery**: the sentimental and contextual things. Photos of people at the table, a video, a note from the cookbook author. It's hidden until something is in it.

## The labels on every recipe

At the top of each file are a few labeled lines (called "front matter"). They're what lets one folder of files become a searchable website and a book:

- **title**: the name of the dish.
- **from**: the kitchen it's listed under: **RKBayliss** (Rod and Katherine's own), **Bayliss** (Rod's family), or **Paseman** (Katherine's family).
- **credit**: the person it came from, as the family calls them: Mommy, Aunt B, Bill.
- **category**: exactly one section: Weeknight Mains, Weeknight Sides, Holidays, Special Occasion, Desserts, Magnificent Cakes, or Drinks.
- **tags**: occasions and other useful words, like thanksgiving, christmas, or postpartum. Tap one on a recipe page to see every recipe with it.
- **status**: *draft* while it's being written down (shown as "in progress"), *done* when it's final. Only finished recipes go in the printed book.
- **archive**: puts the recipe in The Archive.
- **source**: the cookbook or website it came from.
- **story_by**: who wrote the original description.
- **photos**: the photo files, main photo first.

Here's the top of a real one:

```
---
title: "Potato Salad"
from: RKBayliss
credit: "Katherine"
category: Weeknight Sides
tags: []
time: 30 min
status: draft
photos: []
---

## Turning it into a website and a book

The printed book is made from the same files as the website, so there is never a second copy to keep in sync. The site has a "book" version of every page: a cover, a contents page, and each recipe set for paper. A copy of Chrome with no window prints those pages to PDF. It prints each book twice: the first pass finds the page every recipe landed on, those page numbers are written into the contents, and the second pass is the final PDF. Drafts are left out, The Archive is its own part at the end, and each kitchen also gets its own smaller book.

## Make your own

You don't need to know how to code, especially with an AI assistant like Claude to do the typing. Here's what we did.

1. **Make a GitHub account** at [github.com](https://github.com). GitHub stores the files, keeps every past version of every recipe, and hosts the website for free.
2. **Make an organization** for your family, so the cookbook doesn't belong to one person's account: on GitHub, open your profile picture menu, choose **Your organizations**, then **New organization**, and pick the free plan. Give it a name like your family's (ours is `rkbayliss`), then invite whoever else will edit.
3. **Copy our cookbook** with this link: **[start your own cookbook from ours](https://github.com/new?template_name=cookbook&template_owner=rkbayliss)**. It makes a fresh copy (GitHub calls it a repository) with our design, scripts, recipe template and instructions, but none of our history. Choose your organization as the owner and give it a name like `cookbook`.
4. **Clear out our recipes.** Your copy starts with ours in it. Open it in [Claude Code](https://claude.ai/code) and ask Claude to run `npm run start-fresh -- --yes` (or run it yourself on a computer with Node.js). That removes our recipes, photos and header picture, keeps one example recipe so you can see the format, and resets the title and pages to placeholders.
5. **Turn on the website**: in the repository's **Settings → Pages**, set **Source** to **GitHub Actions**. From then on, every change you save to the `main` branch rebuilds the site and the PDFs, and your cookbook appears at `https://<your-organization>.github.io/<repository>/`.
6. **Make it yours**: set your title, tagline, kitchens, header photo and links in `theme/_data/site.json`, rewrite the About and Pantry pages, and ask Claude to update `CLAUDE.md` for your family.
7. **Add recipes.** Copy `recipes/_template.md` for each one, or hand the recipe to Claude and let it do it. The instructions it follows are in `CLAUDE.md`, a plain-language rulebook for the project: where files go, what the labels mean, how to name photos, and to never rewrite a family member's words.

Small edits can be made right on GitHub: every recipe page has an **Edit** button that opens its file there.

## Keeping it going

A family cookbook is never finished. Recipes start as drafts with a single line and fill in over time. Notes get added after each holiday. My mom sends a memory over text and it goes in as her own note on the recipe. Because each recipe is a small text file and GitHub keeps every version, nothing is ever lost, and anyone in the family can add to it.
