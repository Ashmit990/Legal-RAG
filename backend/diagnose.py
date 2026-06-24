import chromadb

client = chromadb.PersistentClient(path="C:/Users/Acer/Desktop/Rights/backend/legal_db")
collection = client.get_or_create_collection("nepal_laws")

print("=" * 60)
print("CHECK 1: What act does Section 37 belong to?")
print("=" * 60)

results = collection.get(where={"section_num": "37"})
for doc, meta in zip(results["documents"], results["metadatas"]):
    print(f"Act: {meta['act_name']}")
    print(f"Section: {meta['section_num']}")
    print(f"Title: {meta['section_title']}")
    print(f"Text: {doc[:150]}...")
    print()

print("=" * 60)
print("CHECK 2: How many chunks got dumped into 'preamble'?")
print("=" * 60)

for act in ["Labour Act, 2017", "Consumer Protection Act, 2018",
            "Right to Information Act, 2007", "Right to Housing Act, 2018"]:
    all_docs = collection.get(where={"act_name": act})
    preamble_count = sum(1 for m in all_docs["metadatas"] if m["section_num"] == "preamble")
    total = len(all_docs["metadatas"])
    print(f"{act}: {total} total chunks, {preamble_count} tagged as 'preamble'")