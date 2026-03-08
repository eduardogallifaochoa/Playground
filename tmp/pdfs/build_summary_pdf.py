from reportlab.lib.pagesizes import letter
from reportlab.pdfgen import canvas
from reportlab.lib import colors

out_path = r"C:\Users\admed\OneDrive\Documents\Playground\output\pdf\Montgomery_Pulse_OnePage_Summary.pdf"

w, h = letter
c = canvas.Canvas(out_path, pagesize=letter)

# Palette
bg = colors.HexColor('#F4F7F5')
primary = colors.HexColor('#116149')
text = colors.HexColor('#1A2A24')
muted = colors.HexColor('#4D655B')
border = colors.HexColor('#C7D8D0')
panel = colors.HexColor('#FFFFFF')

# Page bg + header band
c.setFillColor(bg)
c.rect(0, 0, w, h, stroke=0, fill=1)
c.setFillColor(colors.HexColor('#EAF3EE'))
c.rect(0, h-64, w, 64, stroke=0, fill=1)

c.setFillColor(primary)
c.setFont('Helvetica-Bold', 21)
c.drawString(34, h-36, 'Montgomery Pulse - One-Page Judge Summary')
c.setFillColor(muted)
c.setFont('Helvetica', 10)
c.drawString(34, h-52, 'Hackathon project summary based on repository evidence')


def draw_panel(x, y_top, width, height, title, body_lines, bullets=False):
    c.setFillColor(panel)
    c.setStrokeColor(border)
    c.roundRect(x, y_top - height, width, height, 7, stroke=1, fill=1)

    c.setFillColor(primary)
    c.setFont('Helvetica-Bold', 12)
    c.drawString(x + 10, y_top - 18, title)

    c.setFillColor(text)
    c.setFont('Helvetica', 10)
    y = y_top - 34
    if bullets:
        for line in body_lines:
            c.drawString(x + 10, y, '-')
            c.drawString(x + 20, y, line)
            y -= 13
    else:
        for line in body_lines:
            c.drawString(x + 10, y, line)
            y -= 13

# Top row
content_top = h - 78
panel_w = (w - 34 - 34 - 14) / 2

what_is = [
    'A client-side civic dashboard MVP that converts',
    'Montgomery city-services data into plain-language insight.',
    'It uses two local datasets and deterministic logic',
    'for reliable, demo-ready analysis.'
]
who_for = [
    'Primary persona: Montgomery residents who want',
    'quick, understandable service-status context.',
    '(Also referenced in repo: community organizers',
    'and city stakeholders.)'
]

draw_panel(34, content_top, panel_w, 98, 'What it is', what_is, bullets=False)
draw_panel(34 + panel_w + 14, content_top, panel_w, 98, "Who it's for", who_for, bullets=False)

# Middle large panel
what_does = [
    'Lets users switch between 311 requests and sanitation operations datasets.',
    'Generates a plain-language summary for the selected dataset.',
    'Shows exactly three deterministic insight cards.',
    'Provides Ask Montgomery prompts plus lightweight intent matching.',
    'Returns explicit fallback guidance for unsupported questions.',
    'Displays source/fallback transparency notes for local demo data.',
    'Handles loading, empty, and dataset-error states clearly.'
]

draw_panel(34, content_top - 110, w - 68, 146, 'What it does', what_does, bullets=True)

# Bottom two columns
how_works = [
    'Static frontend: index.html + styles.css + app.js.',
    'Data adapter: src/dataAdapter.js loads local JSON.',
    'Insight engine: src/insightEngine.js builds summary + 3 cards.',
    'Q&A engine: src/qaEngine.js maps intents to responses.',
    'UI layer: src/ui.js renders safe DOM state updates.',
    'Automated integration/E2E tests: Not found in repo.'
]
run_steps = [
    'Open terminal in project root.',
    'Run: python -m http.server 8000',
    'Open: http://localhost:8000',
    'Static deploy: README lists Netlify settings',
    '(no build command, publish directory ".").',
    'Backend/API service code: Not found in repo.'
]

bottom_top = content_top - 266
bottom_h = 165
draw_panel(34, bottom_top, panel_w, bottom_h, 'How it works (repo-evidenced)', how_works, bullets=True)
draw_panel(34 + panel_w + 14, bottom_top, panel_w, bottom_h, 'How to run (minimal)', run_steps, bullets=True)

# Footer
c.setStrokeColor(border)
c.line(34, 26, w - 34, 26)
c.setFillColor(muted)
c.setFont('Helvetica-Oblique', 8.5)
c.drawString(34, 14, 'If a detail is absent in code/docs, it is marked as "Not found in repo".')

c.save()
print(out_path)
