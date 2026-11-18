"""Extract legislative text, not editorial matter, from the supplied official BOE PDF.

Requires pdftotext. Run from the repository root. The pinned digest deliberately
rejects replacement PDFs until their source, edition and extraction are reviewed.
This local edition is evidence of coverage, not verification of current law.
"""
from pathlib import Path
import hashlib
import json
import re
import subprocess

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / 'docs/Conocmiento/BOE-599_Normativa_para_ingreso_Escala_de_Cabos_y_Guardias_del_Cuerpo_de_la_Guardia_Civil.pdf'
SHA256 = '81cefe1932f27546598da5d553f713bf33e4f3fe59655b3b8264c56ac4cbefc1'


def extract():
    if hashlib.sha256(SOURCE.read_bytes()).hexdigest() != SHA256:
        raise ValueError('The official source PDF changed; review its provenance and edition first.')
    text = subprocess.run(['pdftotext', '-layout', str(SOURCE), '-'],
                          check=True, capture_output=True, text=True).stdout
    start = text.index('Referencia: BOE-A-1889-4763')
    text = text[start:text.index('§ 17', start)]
    articles = {}
    current = None
    heading = False
    for line in text.splitlines():
        value = line.strip()
        if not value or value.startswith(('NORMATIVA PARA INGRESO', '§ ')) or re.match(r'^– \d+ –$', value):
            continue
        match = re.match(r'Artículos? (\d+(?: bis| ter)?)(?: a (\d+))?\.', value)
        if match:
            current = match[1].replace(' ', '-')
            if match[2]:
                current += '-' + match[2]
            if current in articles:
                raise ValueError('Duplicate article: ' + current)
            articles[current] = []
            heading = False
            continue
        if re.match(r'^(CAPÍTULO|TÍTULO|LIBRO|Sección)\b', value):
            heading = True
        if not current or heading:
            continue
        indent = len(line) - len(line.lstrip())
        if indent >= 16 or value == '[...]':
            continue
        if not articles[current] or indent >= 7:
            articles[current].append(value)
        else:
            articles[current][-1] += ' ' + value

    # Give each repealed article its own position without restoring historical law.
    expanded = {}
    for label, paragraphs in articles.items():
        parts = label.split('-')
        if len(parts) == 2 and all(p.isdigit() for p in parts):
            if paragraphs != ['(Derogados)']:
                raise ValueError('Unexpected non-repealed range: ' + label)
            for number in range(int(parts[0]), int(parts[1]) + 1):
                expanded[str(number)] = ['(Derogado)']
        else:
            expanded[label] = paragraphs
    expected = {str(n) for n in range(1, 333)} | {'94-bis', '172-bis', '172-ter', '173-bis', '176-bis', '299-bis'}
    if set(expanded) != expected or not all(expanded.values()):
        raise ValueError('Civil Code coverage mismatch')
    if any(re.search(r'�|NORMATIVA PARA INGRESO|§ 16|– \d+ –', ' '.join(p)) for p in expanded.values()):
        raise ValueError('Extraction contains page furniture or replacement characters')
    return {
        'source': 'BOE-A-1889-4763',
        'sourcePdf': str(SOURCE.relative_to(ROOT)),
        'sourceSha256': SHA256,
        'compilationEdition': '2026-05-20',
        'civilCodeLastAmendmentInSource': '2025-01-03',
        'currentConsolidationVerified': False,
        'articles': expanded,
    }


if __name__ == '__main__':
    data = extract()
    destination = ROOT / 'lib/tema7/civil-code.snapshot.json'
    destination.write_text(json.dumps(data, ensure_ascii=False, indent=2) + '\n')
    print(f'{len(data["articles"])} legislative positions extracted to {destination.relative_to(ROOT)}')
