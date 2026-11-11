# Project Brief: Intentional Things Finder (fresh start)

This is a brief for building the project again from scratch. It covers what the product is for, what it has to do, and what it needs. It doesn't say how to build it. The matching approach in particular is open, and a new design is welcome.

---

## 1. The idea in one line

> **"You have a free evening. Here's how to not waste it."**

It should feel like a friend who knows the city and texts you three good ideas. It should not feel like a directory, a review site or a "Top 50" list.

## 2. Who it's for

- People who want to spend free time well: locally distinctive places and experiences, not the obvious chain or tourist default.
- The first city is **Madison, WI**. The design shouldn't stop it from working in other cities later, including in a "travel mode" where someone is visiting a place they don't know.
- The user is often deciding **right now** ("I have two hours"), and sometimes planning ahead ("Saturday morning").

## 3. Product principles (keep these)

1. **Three suggestions, max. No scrolling.** The limit is the product. Offering fewer, better options is the whole value.
2. **Curation over exhaustiveness.** Not having a place is better than having a mediocre one.
3. **Little friction in, real help out.** Getting a first useful answer should take seconds, not a form. Every suggestion should give you what you need to *go*: is it open, how far is it, what should you do when you get there.
4. **Honest about time and conditions.** Never suggest something that is closed, out of season, already over, or a bad idea in the current weather or daylight.
5. **A distinct voice.** Writing about each place is specific, opinionated and practical, never promotional. Examples of the tone:
   - "Not a craft cocktail bar. Not trying to be."
   - "Most people walk past the lock and dam without stopping. Don't."
   - "Order the cortado. Sit at the window facing the square. Bring something to read that isn't on a screen."
   - "Bring nothing. Watch the water."
6. **Calm, intentional design.** No infinite feeds, no engagement tricks, no clutter.

## 4. The core problem: matching a person to the right options

**This is the main thing to rethink.** Given:

- **What the person wants.** This is usually vague and emotional: "need to think", "date night", "kids need to burn energy", "rainy afternoon", "a friend is visiting", "cheap", "surprise me". It might be typed, tapped, spoken or implied.
- **Their constraints.** How much time they have, when they're starting, where they are, how they'll get there, who's with them (kids, a partner, a group), energy level, budget.
- **The current context.** Time of day, day of week, season, weather, sunset or daylight, what's happening this week, what's open.
- **What we know about them**, if anything: places they've been, liked, skipped or saved.

…pick **three options** that are each a good fit, are different from each other, and are all actually doable right now (or at the requested time).

What a good answer looks like:
- Each pick comes with a short, human **reason it fits** this person and this moment.
- The three picks aren't three versions of the same thing (not three cafés).
- There's room for the occasional pleasant surprise.
- The results get better over time based on what the person actually does, not just what they click.
- When nothing fits, it says so honestly and gracefully instead of filling space.
- The results can be explained and debugged: someone working on it can tell why a pick was chosen.

What hasn't worked before:
- Asking people to describe their mood on abstract numeric scales (for example, "quiet ↔ lively" sliders) felt unnatural, and the matching built on those scales was fragile.
- Asking a lot of questions before showing anything defeated the point.
- Logic duplicated in several places drifted apart and produced quietly wrong results.

## 5. Capabilities

### Must have
- A quick way to say what you're in the mood for, plus how much time you have and when you're starting. Going from "now" with almost no input should be the default.
- Three suggestions, each showing: name, what it is, the story (why it's special), the nudge (exactly what to do there), whether it's open and until when, how far it is from you, and a one-line reason it fits.
- Both **places** (ongoing spots such as parks, cafés, bookstores, bars, museums, trails) and **events** (dated things such as concerts, readings, markets, lectures).
- Awareness of opening hours, seasons, local time zone, weather and daylight.
- A way to reject one suggestion and get a replacement without starting over.
- A way to open directions.
- Mobile-first, accessible, with light and dark themes.

### Should have
- Memory: what you've been shown, saved or done, and a light "Did you go?" check-in afterward to learn from.
- A short "save for later" list (deliberately small).
- Sharing a suggestion with a friend.
- Installable on a phone home screen, with reasonable behavior offline.

### Nice to have (the fun layer)
- Short itineraries for longer windows (two or three picks that work well in sequence).
- Group decisions, where several people narrow down the options together.
- Seasonal and "live" moments ("the lake froze last night", "lilacs are peaking this week").
- A personal map or "passport" of places you've been.
- Multiple cities and a travel mode.
- Calendar awareness (knows when you're free).

## 6. Content and data needs

The product depends on content quality. It needs:

- **A curated set of places** (roughly 150 to 200 for Madison as a target), each with:
  - name, category, neighborhood, location
  - a **story** (2–3 sentences: what makes it distinct and why it matters)
  - a **nudge** (2–3 sentences: specific, insider-level advice for doing it well)
  - accurate hours, seasonality and price level
  - whatever descriptive attributes the matching approach needs (left open on purpose)
- **A stream of local events** from a few reliable public sources, filtered so that only events worth recommending get through.
- **Live context:** weather forecast, sunrise and sunset, and possibly local conditions such as beach closures, ice rinks and bike share.
- **A way to keep data fresh and trustworthy.** Hours, closures and events change. Data that can't be trusted shouldn't be shown as if it can.
- **A way for the owner to add or edit places easily** while keeping the editorial bar high.

Material from the previous attempt that can be reused, with care:
- Draft stories and nudges in the house voice (`content-drafts/`, `discover-madison-places.csv`). The writing is the most valuable part. The structured fields in that data, especially hours, are often placeholders and **shouldn't be trusted**.
- The voice guidelines in `CONTENT_EXPANSION_PLAN.md` ("Content Quality Standards").

## 7. Practical needs and constraints

- **Cheap to run.** This is a personal project, so hosting and API costs should stay low (a few dollars a month, not hundreds).
- **Simple to maintain** by one person. A small number of moving parts, one source of truth for each piece of logic, and a single deploy target.
- **Tested where correctness matters:** time zones, opening hours, seasons, event windows and the matching logic. Many past bugs were quietly wrong results, not crashes.
- **Secrets stay out of the repository.**
- **Privacy:** location and personal history stay minimal and preferably on the device unless there's a clear reason otherwise.
- **Documentation:** a single clear README, not a pile of planning files.

## 8. Lessons from the first attempt

- It shipped with **time zone bugs** (server time instead of local time), so "open now" and "this evening" were wrong.
- **Hours data was mostly placeholders**, so suggestions often weren't really open.
- **Two copies of the core logic** and **two deploy targets** drifted apart.
- The **fallback path silently returned nothing** after the input format changed.
- Much infrastructure was built (scrapers, vector search, many scripts and migrations) before the core experience felt right. **Make the core loop delightful with a small amount of trustworthy data first, then scale up.**

## 9. What success looks like

A person opens the app with a free hour or evening. Within a few seconds they see three options that feel like they came from a friend who knows them and the city. They're all open, all reachable, and clearly different from each other. The person picks one and goes, and the next time the suggestions are a little better.
