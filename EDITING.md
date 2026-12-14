# How to edit the GitaWise website

Everything on the site comes from simple text files in the `content` folder and photos in `public/images`.
Change a file on the **`staging`** branch, and the staging site updates by itself in about a minute.

> **Always work on the `staging` branch.** The `main` branch is the live website.
> On GitHub, check that the branch menu at the top left says `staging` before you edit.

---

## 1. Change text on a page

1. Go to the repository on GitHub and switch the branch menu to **staging**.
2. Open `content` → `pages` → the page you want (for example `events.yaml` for the Events page).
3. Click the **pencil icon** (Edit this file).
4. Change the words after `title:`, `text:` and so on. Leave everything before the colon as it is.
5. Click **Commit changes…**, write a short note (e.g. "Update event dates"), and choose **Commit directly to the staging branch**.
6. Wait about a minute and refresh the staging site.

### Text formatting

| You type | You get |
| --- | --- |
| `**important**` | **important** |
| `_note_` | _note_ |
| `[Register here](https://forms.gle/...)` | a link |
| A blank line between paragraphs | A new paragraph |

### Three rules that keep the file working

- **Keep the spaces at the start of each line exactly as they are.** The indentation tells the site which text belongs to which section.
- **If a line of text contains a colon followed by a space (`: `), or starts with a special character like `#`, `*`, `[` or `"`, put the text in double quotes:** `title: "Classes: 2027"`.
- **Long text** goes after `text: >-` on the following lines, indented, like the existing examples. You can write as many lines as you like there.

If the staging site doesn't update after a few minutes, a typo probably broke the file. Ask Anish, or look at the latest commit on GitHub. A red ✗ next to it means the build failed, and the details say which file and line.

---

## 2. Replace a photo

**Easiest way: upload a new photo with the same name.**

1. Switch to the **staging** branch, open `public` → `images`.
2. Click **Add file → Upload files**, drag in your photo **renamed to exactly the same name** as the one it replaces (e.g. `annual-day-group.jpg`).
3. Commit to the `staging` branch.

**Or use a new photo name:** upload it to `public/images`, then edit the page file and change the line `image: /images/old-name.jpg` to `image: /images/new-name.jpg`.

Photo tips: landscape photos work best. Keep them under about 2 MB. Use lowercase names with dashes and no spaces (`summer-picnic-2026.jpg`).

---

## 3. Add or remove items

Lists of cards, events, gallery photos and so on are lines that start with `- `. To add one, copy a whole existing item (from its `- ` line down to just before the next `- `), paste it underneath, and change the words. To remove one, delete its whole block.

Example: one card in a list

```yaml
      - image: /images/picnic-lunch.jpg
        title: Community Gathering
        text: Join us for our summer picnic on June 14.
        button: { label: Ask for Details, link: /contact }
```

---

## 4. YouTube and Instagram

- **YouTube** updates by itself. The newest videos from the GitaWise channel appear on the Home and Events pages within about an hour of uploading. To show more or fewer, change `count:` in the `youtube` section of `home.yaml` or `events.yaml`.
- **Instagram** shows the posts you choose. On Instagram, open a post, tap **⋯ → Copy link**, and paste it under `posts:` in the `instagram` section of `events.yaml`, one per line starting with `- `. Newest first is best; three or six posts fill the rows neatly.

---

## 5. Site-wide settings (`content/site.yaml`)

- **Menu and footer links**: the `menu:` and `footer:` lists.
- **Social links**: Instagram, YouTube, Facebook.
- **Color theme**: `theme: blue` (other options: `sage`, `maroon`, `purple`, `teal`). While `showThemePicker: true`, the color dots at the top let you preview the themes.
- **Draft notice**: set `showDraftNotice: false` to remove the grey "draft" note above the footer.
- **Contact email**: `contactEmail: info@gitawise.org` (the address the contact form uses).

---

## 6. Going live

When the team is happy with staging, a site admin opens a pull request from `staging` into `main` on GitHub and merges it. The live site updates in about a minute.

## Prefer to edit with AI?

If you use Claude Code (or similar), open this repository, make sure you're on the `staging` branch, and ask in plain words, e.g. *"On the Events page, change the first event to Gita Jayanti on December 20 and use the photo I just added."* Review the change on the staging site after it's pushed.
