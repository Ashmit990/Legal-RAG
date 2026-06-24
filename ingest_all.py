import pdfplumber
import re
import chromadb

# ── ABSOLUTE PATHS ──────────────────────────────────────
BASE = "C:/Users/Acer/Desktop/Rights/backend"

client = chromadb.PersistentClient(path=f"{BASE}/legal_db")
collection = client.get_or_create_collection("nepal_laws")

print(f"📚 Starting fresh. Current docs: {collection.count()}")

# ── HELPERS ─────────────────────────────────────────────
def clean_text(text):
    lines = text.split('\n')
    cleaned = [
        line for line in lines
        if not re.match(r'^\d{1,4}$', line.strip())
    ]
    return '\n'.join(cleaned)

def chunk_by_sections(text):
    pattern = r'\n(?=\d{1,3}\.\s+[A-Z])'
    sections = re.split(pattern, text)
    return [s.strip() for s in sections if s.strip()]

def extract_section_info(chunk):
    match = re.match(r'^(\d{1,3})\.\s+([^:]+):', chunk)
    if match:
        return match.group(1), match.group(2).strip()
    return None, None

def ingest_pdf(file_path, act_name, id_prefix):
    print(f"\n📖 Ingesting: {act_name}")

    try:
        with pdfplumber.open(file_path) as pdf:
            full_text = ""
            for page in pdf.pages:
                text = page.extract_text()
                if text:
                    full_text += clean_text(text) + "\n"
    except Exception as e:
        print(f"❌ Failed to open {file_path}: {e}")
        return

    chunks = chunk_by_sections(full_text)
    print(f"📦 {len(chunks)} chunks found")

    documents = []
    ids = []
    metadatas = []

    for i, chunk in enumerate(chunks):
        section_num, section_title = extract_section_info(chunk)
        documents.append(chunk)
        ids.append(f"{id_prefix}_{i}")
        metadatas.append({
            "act_name": act_name,
            "section_num": section_num if section_num else "preamble",
            "section_title": section_title if section_title else "Preamble",
        })

    collection.add(
        documents=documents,
        ids=ids,
        metadatas=metadatas
    )
    print(f"✅ Done — {len(chunks)} sections stored")


# ── ALL 4 PDFS ──────────────────────────────────────────
pdfs = [
    {
        "file": f"{BASE}/data/raw_pdfs/labor_act_2017.pdf",
        "act_name": "Labour Act, 2017",
        "id_prefix": "labor_act"
    },
    {
        "file": f"{BASE}/data/raw_pdfs/consumer_protection_act.pdf",
        "act_name": "Consumer Protection Act, 2018",
        "id_prefix": "consumer_act"
    },
    {
        "file": f"{BASE}/data/raw_pdfs/rti_act_2007.pdf",
        "act_name": "Right to Information Act, 2007",
        "id_prefix": "rti_act"
    },
    {
        "file": f"{BASE}/data/raw_pdfs/housing-act-2075-2018-english.pdf",
        "act_name": "Right to Housing Act, 2018",
        "id_prefix": "housing_act"
    },
]

for pdf in pdfs:
    ingest_pdf(pdf["file"], pdf["act_name"], pdf["id_prefix"])

print(f"\n🎉 Total docs in DB: {collection.count()}")