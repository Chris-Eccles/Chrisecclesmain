# Chrisecclesmain

Personal website for Chris Eccles, a Computer Science teacher: https://christophereccles.co.uk

Plain HTML and CSS with no build step. Vercel publishes `main`.

- `index.html`, `resources.html`, `projects.html`, `about.html`: the pages. The header, contact section and footer are repeated in each one.
- `css/site.css`: the whole look
- `js/starter.js`: the binary starter on the home page
- `ai-for-teachers.html`: the free AI course, opened online. `downloads/ai-for-teachers.html` is the same course as one file with its fonts inside. Both are made from `course/source.html` by `python3 course/build.py`, so edit the source and run that.
- `course/fx.js`: button effects, put inside the course page by `build.py`
- `admin.html`, `js/admin.js`, `js/count.js`: a private page with daily totals of opens and downloads. Nothing about visitors is stored.
- `images/`: photos, and screenshots of the resources and projects
- `study-sites.html`, `study-sites/`: the advert page for bespoke study websites, with its questionnaire (answers go to Chris by WhatsApp) and demo sites. It stands alone and has its own look.
