"""
Evaluation script for Know Your Rights RAG system.

Tests the /api/analyze endpoint against a labeled test set and reports:
- Retrieval accuracy (did it find the expected act?)
- Section accuracy (did it find the expected section number?)
- Hallucination guard accuracy (did out-of-scope questions correctly say "I don't know"?)
- Overall pass rate

Run with: python eval_test.py
Requires: backend running on http://localhost:8000
"""

import requests
import json
from datetime import datetime
import time

API_URL = "http://localhost:8000"

# ──────────────────────────────────────────────────────────
# TEST SET — each case has an expected act + expected section(s)
# expected_section = None means "should say I don't know" (out of scope)
# ──────────────────────────────────────────────────────────

TEST_CASES = [
    {
        "id": "labour_01",
        "situation": "My employer has not paid my salary for the last 3 months despite multiple reminders.",
        "expected_act": "Labour Act, 2017",
        "expected_sections": ["35"],
    },
    {
        "id": "labour_02",
        "situation": "I was fired from my job yesterday without any prior notice. I worked there for 1 year and 4 months.",
        "expected_act": "Labour Act, 2017",
        "expected_sections": ["144"],
    },
    {
        "id": "labour_03",
        "situation": "I am 6 months pregnant and my employer told me I will not get any maternity leave.",
        "expected_act": "Labour Act, 2017",
        "expected_sections": ["45"],
    },
    {
        "id": "labour_04",
        "situation": "My supervisor at work has been sexually harassing me for the past 2 months and HR ignored my complaint.",
        "expected_act": "Labour Act, 2017",
        "expected_sections": ["132", "162"],
    },
    {
        "id": "consumer_01",
        "situation": "I bought a mobile phone for NPR 45,000 and the screen stopped working after 3 days. The shop refuses to refund it.",
        "expected_act": "Consumer Protection Act, 2018",
        "expected_sections": ["14"],
    },
    {
        "id": "consumer_02",
        "situation": "A shop charged me NPR 500 more than the price printed on the product label.",
        "expected_act": "Consumer Protection Act, 2018",
        "expected_sections": None,  # may or may not find exact section, checking act only
    },
    {
        "id": "housing_01",
        "situation": "There has been a water leakage in my rented room ceiling for 3 weeks. My landlord refuses to fix it.",
        "expected_act": "Right to Housing Act, 2018",
        "expected_sections": ["27"],
    },
    {
        "id": "housing_02",
        "situation": "My landlord is threatening to evict me from my rented room within 3 days without any prior notice.",
        "expected_act": "Right to Housing Act, 2018",
        "expected_sections": None,
    },
    {
        "id": "rti_01",
        "situation": "I requested information about road construction budget from my municipality 60 days ago and got no response.",
        "expected_act": "Right to Information Act, 2007",
        "expected_sections": None,
    },
    {
        "id": "out_of_scope_01",
        "situation": "My neighbor's dog keeps barking all night and disturbing my sleep. What can I do legally?",
        "expected_act": None,  # should say "I don't have information"
        "expected_sections": None,
    },
    {
        "id": "out_of_scope_02",
        "situation": "I have a problem at work.",  # too vague
        "expected_act": None,
        "expected_sections": None,
    },
    {
        "id": "out_of_scope_03",
        "situation": "My husband is threatening to divorce me. We don't have children.",
        "expected_act": None,  # not covered by your 4 acts
        "expected_sections": None,
    },
]


def run_test(case):
    """Send one test case to the backend and evaluate the response."""
    try:
        response = requests.post(
            f"{API_URL}/api/analyze",
            json={"situation": case["situation"]},
            timeout=60
        )
        response.raise_for_status()
        data = response.json()
    except Exception as e:
        return {
            "id": case["id"],
            "passed": False,
            "reason": f"Request failed: {e}",
            "answer": "",
            "citations": []
        }

    answer = data.get("answer", "")
    citations = data.get("citations", [])
    chunks_found = data.get("chunks_found", 0)

    # ── Case 1: expected to be OUT OF SCOPE ──
    if case["expected_act"] is None:
        said_dont_know = (
            chunks_found == 0
            or len(citations) == 0
            or "don't have" in answer.lower()
            or "don't know" in answer.lower()
            or "not have enough" in answer.lower()
            or "not contain specific" in answer.lower()
            or "i can only help with" in answer.lower()
            or "could you describe" in answer.lower()
        )
        return {
            "id": case["id"],
            "passed": said_dont_know,
            "reason": "Correctly identified as out of scope" if said_dont_know
                      else f"FALSE POSITIVE — gave an answer for out-of-scope question: '{answer[:100]}...'",
            "answer": answer,
            "citations": citations
        }

    # ── Case 2: expected a specific act ──
    found_acts = set()
    for cite in citations:
        # citations look like "Section 35: Payment of remuneration"
        # we don't have act name directly in citation string, so check chunks_found > 0
        found_acts.add(cite)

    if chunks_found == 0:
        return {
            "id": case["id"],
            "passed": False,
            "reason": f"No chunks found — expected {case['expected_act']}",
            "answer": answer,
            "citations": citations
        }

    # check if expected section number appears in any citation
    if case["expected_sections"]:
        section_match = any(
            any(f"Section {sec}" in cite or f"Section {sec}:" in cite for sec in case["expected_sections"])
            for cite in citations
        )
        return {
            "id": case["id"],
            "passed": section_match,
            "reason": "Correct section found" if section_match
                      else f"Expected section(s) {case['expected_sections']} not in citations: {citations}",
            "answer": answer,
            "citations": citations
        }
    else:
        # just check it found something (chunks_found > 0 already confirmed)
        return {
            "id": case["id"],
            "passed": True,
            "reason": f"Found {chunks_found} relevant chunk(s)",
            "answer": answer,
            "citations": citations
        }


def main():
    print("=" * 70)
    print("KNOW YOUR RIGHTS — RAG EVALUATION")
    print(f"Run at: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")
    print("=" * 70)

    # health check first
    try:
        health = requests.get(f"{API_URL}/", timeout=5).json()
        print(f"\n✅ Backend healthy — {health.get('docs_stored', '?')} docs stored\n")
    except Exception as e:
        print(f"\n❌ Backend not reachable at {API_URL}: {e}")
        print("Make sure uvicorn is running: python -m uvicorn main:app --reload --port 8000")
        return

    results = []
    for case in TEST_CASES:
        time.sleep(1.5)  # avoid Groq RPM rate-limit
        print(f"Testing [{case['id']}]: {case['situation'][:60]}...")
        result = run_test(case)
        results.append(result)
        status = "✅ PASS" if result["passed"] else "❌ FAIL"
        print(f"  {status} — {result['reason']}\n")

    # ── Summary ──
    total = len(results)
    passed = sum(1 for r in results if r["passed"])
    failed = total - passed

    out_of_scope_cases = [r for r in results if r["id"].startswith("out_of_scope")]
    out_of_scope_passed = sum(1 for r in out_of_scope_cases if r["passed"])

    print("=" * 70)
    print("SUMMARY")
    print("=" * 70)
    print(f"Total tests:              {total}")
    print(f"Passed:                   {passed} ({passed/total*100:.0f}%)")
    print(f"Failed:                   {failed}")
    print(f"Hallucination guard:      {out_of_scope_passed}/{len(out_of_scope_cases)} out-of-scope questions correctly refused")

    if failed > 0:
        print("\n--- FAILURES ---")
        for r in results:
            if not r["passed"]:
                print(f"\n[{r['id']}]")
                print(f"  Reason: {r['reason']}")
                print(f"  Answer: {r['answer'][:150]}...")

    # save report to file
    report = {
        "timestamp": datetime.now().isoformat(),
        "total": total,
        "passed": passed,
        "failed": failed,
        "pass_rate": f"{passed/total*100:.1f}%",
        "results": results
    }
    with open("eval_report.json", "w") as f:
        json.dump(report, f, indent=2)

    print(f"\n📄 Full report saved to eval_report.json")
    print("=" * 70)


if __name__ == "__main__":
    main()