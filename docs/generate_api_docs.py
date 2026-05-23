"""Convert docs/API.md into DOCX and PDF deliverables.

Run from anywhere:
    python docs/generate_api_docs.py

Produces:
    docs/USO-Warkari-Backend-API.docx
    docs/USO-Warkari-Backend-API.pdf
"""

from __future__ import annotations

import html
import re
from pathlib import Path
from typing import List, Tuple

# ---------- DOCX ----------
from docx import Document
from docx.enum.table import WD_ALIGN_VERTICAL
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml.ns import qn
from docx.oxml import OxmlElement
from docx.shared import Pt, RGBColor, Cm, Inches

# ---------- PDF ----------
from reportlab.lib import colors
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import mm
from reportlab.platypus import (
    HRFlowable,
    PageBreak,
    Paragraph,
    SimpleDocTemplate,
    Spacer,
    Table,
    TableStyle,
    KeepTogether,
)


HERE = Path(__file__).resolve().parent
SRC = HERE / "API.md"
DOCX_OUT = HERE / "USO-Warkari-Backend-API.docx"
PDF_OUT = HERE / "USO-Warkari-Backend-API.pdf"

TITLE = "USO Warkari — Backend API Documentation"
SUBTITLE = "API Contracts for Backend Development"


# ---------------------------------------------------------------------------
# Markdown block parsing (just enough for our API doc)
# ---------------------------------------------------------------------------

Block = Tuple[str, object]  # ("heading", (level, text)) etc.


def parse_markdown(md: str) -> List[Block]:
    lines = md.splitlines()
    blocks: List[Block] = []
    i = 0
    while i < len(lines):
        line = lines[i]

        # Fenced code block
        if line.startswith("```"):
            lang = line[3:].strip()
            i += 1
            code_lines: List[str] = []
            while i < len(lines) and not lines[i].startswith("```"):
                code_lines.append(lines[i])
                i += 1
            i += 1  # skip closing ```
            blocks.append(("code", (lang, "\n".join(code_lines))))
            continue

        # Horizontal rule
        if re.fullmatch(r"-{3,}|_{3,}|\*{3,}", line.strip()):
            blocks.append(("hr", None))
            i += 1
            continue

        # Heading
        m = re.match(r"^(#{1,6})\s+(.*)$", line)
        if m:
            level = len(m.group(1))
            blocks.append(("heading", (level, m.group(2).strip())))
            i += 1
            continue

        # Table
        if "|" in line and i + 1 < len(lines) and re.match(
            r"^\s*\|?[\s:|-]+\|?\s*$", lines[i + 1]
        ):
            header = _split_row(line)
            i += 2  # skip header + separator
            rows: List[List[str]] = []
            while i < len(lines) and "|" in lines[i] and lines[i].strip():
                rows.append(_split_row(lines[i]))
                i += 1
            blocks.append(("table", (header, rows)))
            continue

        # Unordered list
        if re.match(r"^\s*[-*+]\s+", line):
            items: List[str] = []
            while i < len(lines) and re.match(r"^\s*[-*+]\s+", lines[i]):
                items.append(re.sub(r"^\s*[-*+]\s+", "", lines[i]))
                i += 1
            blocks.append(("ul", items))
            continue

        # Ordered list
        if re.match(r"^\s*\d+\.\s+", line):
            items = []
            while i < len(lines) and re.match(r"^\s*\d+\.\s+", lines[i]):
                items.append(re.sub(r"^\s*\d+\.\s+", "", lines[i]))
                i += 1
            blocks.append(("ol", items))
            continue

        # Blank
        if not line.strip():
            i += 1
            continue

        # Paragraph — gather contiguous non-blank lines that aren't another block
        para_lines = [line]
        i += 1
        while i < len(lines) and lines[i].strip() and not _starts_block(lines[i], lines, i):
            para_lines.append(lines[i])
            i += 1
        blocks.append(("p", " ".join(l.strip() for l in para_lines)))

    return blocks


def _starts_block(line: str, lines: List[str], i: int) -> bool:
    if line.startswith("```"):
        return True
    if re.match(r"^#{1,6}\s+", line):
        return True
    if re.fullmatch(r"-{3,}|_{3,}|\*{3,}", line.strip()):
        return True
    if re.match(r"^\s*[-*+]\s+", line):
        return True
    if re.match(r"^\s*\d+\.\s+", line):
        return True
    if (
        "|" in line
        and i + 1 < len(lines)
        and re.match(r"^\s*\|?[\s:|-]+\|?\s*$", lines[i + 1])
    ):
        return True
    return False


def _split_row(line: str) -> List[str]:
    s = line.strip()
    if s.startswith("|"):
        s = s[1:]
    if s.endswith("|"):
        s = s[:-1]
    return [c.strip() for c in s.split("|")]


# ---------------------------------------------------------------------------
# Inline markdown -> plain text / runs
# ---------------------------------------------------------------------------

INLINE_RE = re.compile(
    r"(\*\*([^*]+)\*\*)"            # **bold**
    r"|(`([^`]+)`)"                   # `code`
    r"|(\[([^\]]+)\]\(([^)]+)\))"    # [text](url)
    r"|(\*([^*]+)\*)"                 # *italic*
    r"|(_([^_]+)_)"                   # _italic_
)


def inline_to_runs(text: str) -> List[Tuple[str, str]]:
    """Return [(kind, text)] where kind in {plain, bold, code, italic, link}."""
    out: List[Tuple[str, str]] = []
    pos = 0
    for m in INLINE_RE.finditer(text):
        if m.start() > pos:
            out.append(("plain", text[pos : m.start()]))
        if m.group(1):
            out.append(("bold", m.group(2)))
        elif m.group(3):
            out.append(("code", m.group(4)))
        elif m.group(5):
            out.append(("link", m.group(6)))  # drop URL, keep text
        elif m.group(8):
            out.append(("italic", m.group(9)))
        elif m.group(10):
            out.append(("italic", m.group(11)))
        pos = m.end()
    if pos < len(text):
        out.append(("plain", text[pos:]))
    return out


def inline_to_plain(text: str) -> str:
    return "".join(t for _, t in inline_to_runs(text))


# ---------------------------------------------------------------------------
# DOCX rendering
# ---------------------------------------------------------------------------

def _set_cell_bg(cell, hex_color: str) -> None:
    tc_pr = cell._tc.get_or_add_tcPr()
    shd = OxmlElement("w:shd")
    shd.set(qn("w:val"), "clear")
    shd.set(qn("w:color"), "auto")
    shd.set(qn("w:fill"), hex_color)
    tc_pr.append(shd)


def _add_runs(paragraph, runs: List[Tuple[str, str]]) -> None:
    for kind, txt in runs:
        run = paragraph.add_run(txt)
        if kind == "bold":
            run.bold = True
        elif kind == "italic":
            run.italic = True
        elif kind == "code":
            run.font.name = "Consolas"
            run.font.size = Pt(9.5)
            run.font.color.rgb = RGBColor(0xC7, 0x25, 0x4E)
        elif kind == "link":
            run.font.color.rgb = RGBColor(0x1A, 0x56, 0xDB)
            run.underline = True


def build_docx(blocks: List[Block], out_path: Path) -> None:
    doc = Document()

    # Page margins
    for section in doc.sections:
        section.top_margin = Cm(2.0)
        section.bottom_margin = Cm(2.0)
        section.left_margin = Cm(2.2)
        section.right_margin = Cm(2.2)

    # Default font
    style = doc.styles["Normal"]
    style.font.name = "Calibri"
    style.font.size = Pt(11)

    # Cover
    p = doc.add_paragraph()
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    run = p.add_run(TITLE)
    run.bold = True
    run.font.size = Pt(24)
    run.font.color.rgb = RGBColor(0x1F, 0x2A, 0x44)

    p = doc.add_paragraph()
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    run = p.add_run(SUBTITLE)
    run.italic = True
    run.font.size = Pt(13)
    run.font.color.rgb = RGBColor(0x55, 0x65, 0x7B)

    p = doc.add_paragraph()
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    run = p.add_run("Version 1.0  •  Generated from src/ for backend implementation")
    run.font.size = Pt(10)
    run.font.color.rgb = RGBColor(0x88, 0x92, 0xA6)

    doc.add_paragraph()
    doc.add_paragraph()

    for kind, payload in blocks:
        if kind == "heading":
            level, text = payload  # type: ignore[misc]
            _add_heading(doc, level, text)
        elif kind == "p":
            para = doc.add_paragraph()
            _add_runs(para, inline_to_runs(payload))  # type: ignore[arg-type]
        elif kind == "ul":
            for item in payload:  # type: ignore[union-attr]
                para = doc.add_paragraph(style="List Bullet")
                _add_runs(para, inline_to_runs(item))
        elif kind == "ol":
            for item in payload:  # type: ignore[union-attr]
                para = doc.add_paragraph(style="List Number")
                _add_runs(para, inline_to_runs(item))
        elif kind == "code":
            _add_code_block(doc, payload[1])  # type: ignore[index]
        elif kind == "table":
            header, rows = payload  # type: ignore[misc]
            _add_table(doc, header, rows)
        elif kind == "hr":
            p = doc.add_paragraph()
            p_pr = p._p.get_or_add_pPr()
            p_bdr = OxmlElement("w:pBdr")
            bottom = OxmlElement("w:bottom")
            bottom.set(qn("w:val"), "single")
            bottom.set(qn("w:sz"), "6")
            bottom.set(qn("w:space"), "1")
            bottom.set(qn("w:color"), "B7BECC")
            p_bdr.append(bottom)
            p_pr.append(p_bdr)

    doc.save(out_path)


def _add_heading(doc: Document, level: int, text: str) -> None:
    sizes = {1: 22, 2: 17, 3: 14, 4: 12, 5: 11, 6: 11}
    colors_by_level = {
        1: RGBColor(0x1F, 0x2A, 0x44),
        2: RGBColor(0x1F, 0x4E, 0xD5),
        3: RGBColor(0x33, 0x3E, 0x57),
        4: RGBColor(0x4A, 0x55, 0x6B),
    }
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(12 if level <= 2 else 8)
    p.paragraph_format.space_after = Pt(4)
    run = p.add_run(inline_to_plain(text))
    run.bold = True
    run.font.size = Pt(sizes.get(level, 11))
    run.font.color.rgb = colors_by_level.get(level, RGBColor(0x33, 0x3E, 0x57))


def _add_code_block(doc: Document, code: str) -> None:
    table = doc.add_table(rows=1, cols=1)
    table.autofit = False
    cell = table.cell(0, 0)
    _set_cell_bg(cell, "F4F6FA")
    cell.width = Inches(6.4)

    # Cell border
    tc_pr = cell._tc.get_or_add_tcPr()
    tc_borders = OxmlElement("w:tcBorders")
    for edge in ("top", "left", "bottom", "right"):
        b = OxmlElement(f"w:{edge}")
        b.set(qn("w:val"), "single")
        b.set(qn("w:sz"), "4")
        b.set(qn("w:color"), "D7DCE5")
        tc_borders.append(b)
    tc_pr.append(tc_borders)

    cell.text = ""  # clear default empty paragraph
    para = cell.paragraphs[0]
    run = para.add_run(code)
    run.font.name = "Consolas"
    run.font.size = Pt(9.5)
    run.font.color.rgb = RGBColor(0x1F, 0x2A, 0x44)


def _add_table(doc: Document, header: List[str], rows: List[List[str]]) -> None:
    cols = len(header)
    table = doc.add_table(rows=1 + len(rows), cols=cols)
    table.style = "Light Grid Accent 1"
    table.autofit = True

    # Header
    for j, h in enumerate(header):
        cell = table.cell(0, j)
        _set_cell_bg(cell, "1F4ED5")
        cell.vertical_alignment = WD_ALIGN_VERTICAL.CENTER
        cell.text = ""
        para = cell.paragraphs[0]
        run = para.add_run(inline_to_plain(h))
        run.bold = True
        run.font.color.rgb = RGBColor(0xFF, 0xFF, 0xFF)
        run.font.size = Pt(10.5)

    # Body
    for i, row in enumerate(rows, start=1):
        for j in range(cols):
            cell = table.cell(i, j)
            txt = row[j] if j < len(row) else ""
            cell.text = ""
            para = cell.paragraphs[0]
            _add_runs(para, inline_to_runs(txt))
            for run in para.runs:
                run.font.size = Pt(10)


# ---------------------------------------------------------------------------
# PDF rendering
# ---------------------------------------------------------------------------

def _pdf_styles() -> dict:
    base = getSampleStyleSheet()
    styles = {
        "title": ParagraphStyle(
            "title",
            parent=base["Title"],
            fontName="Helvetica-Bold",
            fontSize=26,
            leading=32,
            textColor=colors.HexColor("#1F2A44"),
            spaceAfter=6,
        ),
        "subtitle": ParagraphStyle(
            "subtitle",
            parent=base["Normal"],
            fontName="Helvetica-Oblique",
            fontSize=13,
            leading=18,
            textColor=colors.HexColor("#55657B"),
            alignment=1,
            spaceAfter=4,
        ),
        "meta": ParagraphStyle(
            "meta",
            parent=base["Normal"],
            fontName="Helvetica",
            fontSize=10,
            textColor=colors.HexColor("#8892A6"),
            alignment=1,
            spaceAfter=18,
        ),
        "h1": ParagraphStyle(
            "h1",
            fontName="Helvetica-Bold",
            fontSize=20,
            leading=26,
            textColor=colors.HexColor("#1F2A44"),
            spaceBefore=14,
            spaceAfter=8,
        ),
        "h2": ParagraphStyle(
            "h2",
            fontName="Helvetica-Bold",
            fontSize=16,
            leading=22,
            textColor=colors.HexColor("#1F4ED5"),
            spaceBefore=12,
            spaceAfter=6,
        ),
        "h3": ParagraphStyle(
            "h3",
            fontName="Helvetica-Bold",
            fontSize=13,
            leading=18,
            textColor=colors.HexColor("#333E57"),
            spaceBefore=10,
            spaceAfter=4,
        ),
        "h4": ParagraphStyle(
            "h4",
            fontName="Helvetica-Bold",
            fontSize=11.5,
            leading=15,
            textColor=colors.HexColor("#4A556B"),
            spaceBefore=8,
            spaceAfter=3,
        ),
        "body": ParagraphStyle(
            "body",
            fontName="Helvetica",
            fontSize=10.5,
            leading=15,
            textColor=colors.HexColor("#1F2A44"),
            alignment=TA_LEFT,
            spaceAfter=6,
        ),
        "li": ParagraphStyle(
            "li",
            fontName="Helvetica",
            fontSize=10.5,
            leading=14,
            leftIndent=14,
            bulletIndent=2,
            textColor=colors.HexColor("#1F2A44"),
            spaceAfter=2,
        ),
        "code": ParagraphStyle(
            "code",
            fontName="Courier",
            fontSize=9,
            leading=12,
            textColor=colors.HexColor("#1F2A44"),
            backColor=colors.HexColor("#F4F6FA"),
            borderColor=colors.HexColor("#D7DCE5"),
            borderWidth=0.5,
            borderPadding=8,
            leftIndent=0,
            rightIndent=0,
            spaceBefore=4,
            spaceAfter=8,
        ),
        "table_cell": ParagraphStyle(
            "table_cell",
            fontName="Helvetica",
            fontSize=9,
            leading=12,
            textColor=colors.HexColor("#1F2A44"),
        ),
        "table_header": ParagraphStyle(
            "table_header",
            fontName="Helvetica-Bold",
            fontSize=9.5,
            leading=12,
            textColor=colors.white,
        ),
    }
    return styles


def _runs_to_html(text: str) -> str:
    runs = inline_to_runs(text)
    out = []
    for kind, t in runs:
        safe = html.escape(t)
        if kind == "bold":
            out.append(f"<b>{safe}</b>")
        elif kind == "italic":
            out.append(f"<i>{safe}</i>")
        elif kind == "code":
            out.append(
                f'<font face="Courier" color="#C7254E" size="9">{safe}</font>'
            )
        elif kind == "link":
            out.append(f'<font color="#1A56DB"><u>{safe}</u></font>')
        else:
            out.append(safe)
    return "".join(out)


def build_pdf(blocks: List[Block], out_path: Path) -> None:
    styles = _pdf_styles()
    doc = SimpleDocTemplate(
        str(out_path),
        pagesize=A4,
        leftMargin=20 * mm,
        rightMargin=20 * mm,
        topMargin=22 * mm,
        bottomMargin=20 * mm,
        title=TITLE,
        author="USO Warkari",
    )

    story = []

    # Cover
    story.append(Paragraph(TITLE, styles["title"]))
    story.append(Paragraph(SUBTITLE, styles["subtitle"]))
    story.append(
        Paragraph(
            "Version 1.0 &nbsp;•&nbsp; Generated from src/ for backend implementation",
            styles["meta"],
        )
    )
    story.append(
        HRFlowable(
            width="100%",
            thickness=0.6,
            color=colors.HexColor("#D7DCE5"),
            spaceBefore=4,
            spaceAfter=14,
        )
    )

    heading_styles = {1: "h1", 2: "h2", 3: "h3", 4: "h4"}

    for kind, payload in blocks:
        if kind == "heading":
            level, text = payload  # type: ignore[misc]
            sty = styles[heading_styles.get(level, "h4")]
            story.append(Paragraph(_runs_to_html(text), sty))
        elif kind == "p":
            story.append(Paragraph(_runs_to_html(payload), styles["body"]))  # type: ignore[arg-type]
        elif kind == "ul":
            for item in payload:  # type: ignore[union-attr]
                story.append(
                    Paragraph(f"• {_runs_to_html(item)}", styles["li"])
                )
        elif kind == "ol":
            for idx, item in enumerate(payload, start=1):  # type: ignore[union-attr]
                story.append(
                    Paragraph(f"{idx}. {_runs_to_html(item)}", styles["li"])
                )
        elif kind == "code":
            code_text = html.escape(payload[1]).replace("\n", "<br/>")  # type: ignore[index]
            story.append(
                KeepTogether(Paragraph(code_text, styles["code"]))
            )
        elif kind == "table":
            header, rows = payload  # type: ignore[misc]
            story.append(_pdf_table(header, rows, styles))
        elif kind == "hr":
            story.append(
                HRFlowable(
                    width="100%",
                    thickness=0.6,
                    color=colors.HexColor("#D7DCE5"),
                    spaceBefore=6,
                    spaceAfter=10,
                )
            )

    def _footer(canvas, doc_):
        canvas.saveState()
        canvas.setFont("Helvetica", 8)
        canvas.setFillColor(colors.HexColor("#8892A6"))
        canvas.drawString(20 * mm, 12 * mm, "USO Warkari — Backend API v1")
        canvas.drawRightString(
            A4[0] - 20 * mm, 12 * mm, f"Page {doc_.page}"
        )
        canvas.restoreState()

    doc.build(story, onFirstPage=_footer, onLaterPages=_footer)


def _pdf_table(header: List[str], rows: List[List[str]], styles: dict) -> Table:
    cols = len(header)
    avail_width = A4[0] - 40 * mm
    col_width = avail_width / cols

    data = [
        [Paragraph(_runs_to_html(h), styles["table_header"]) for h in header]
    ]
    for row in rows:
        padded = list(row) + [""] * (cols - len(row))
        data.append(
            [Paragraph(_runs_to_html(c), styles["table_cell"]) for c in padded[:cols]]
        )

    tbl = Table(data, colWidths=[col_width] * cols, repeatRows=1, hAlign="LEFT")
    tbl.setStyle(
        TableStyle(
            [
                ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#1F4ED5")),
                ("TEXTCOLOR", (0, 0), (-1, 0), colors.white),
                ("ROWBACKGROUNDS", (0, 1), (-1, -1), [colors.white, colors.HexColor("#F7F8FB")]),
                ("GRID", (0, 0), (-1, -1), 0.4, colors.HexColor("#D7DCE5")),
                ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
                ("LEFTPADDING", (0, 0), (-1, -1), 6),
                ("RIGHTPADDING", (0, 0), (-1, -1), 6),
                ("TOPPADDING", (0, 0), (-1, -1), 4),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 4),
            ]
        )
    )
    return tbl


# ---------------------------------------------------------------------------
# Main
# ---------------------------------------------------------------------------

def main() -> None:
    md = SRC.read_text(encoding="utf-8")
    blocks = parse_markdown(md)
    build_docx(blocks, DOCX_OUT)
    build_pdf(blocks, PDF_OUT)
    print(f"DOCX -> {DOCX_OUT}")
    print(f"PDF  -> {PDF_OUT}")


if __name__ == "__main__":
    main()
