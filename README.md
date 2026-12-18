# What Kind of Three Is It? Clustering Stephen Curry's Three-Point Shots

Machine Learning, Class Project 03 (individual) · Tigistu Korga · Fall 2026

**Research question:** What types of three-point shots does Stephen Curry take, and how does his shot selection compare with the rest of the NBA?

## Approach
- **Data:** NBA Shot Logs 2014–15 (Kaggle `dansbecker/nba-shot-logs`), 904 games from Oct 28, 2014 to Mar 4, 2015. 33,024 usable three-point attempts from 252 players after removing 872 recorded under 22 ft (unreliable distances).
- **Features:** `SHOT_DIST`, `CLOSE_DEF_DIST`, `DRIBBLES`, standardized. Made/missed is used only afterwards to compute 3P%.
- **Training:** 10,000 non-Curry threes (`random_state=42`). Curry's 450 threes are held out as unseen data.
- **Models:** K-Means, Agglomerative (Ward), DBSCAN.

## Key results
| | Result |
|---|---|
| K-Means (K=4) | silhouette 0.481: typical, wide-open, off-the-dribble, deep |
| Ward (K=4) | silhouette 0.502, 95.3% agreement with K-Means (ties broken with tiny seeded noise; Ward is sensitive to ties in this data) |
| DBSCAN | eps 0.5 → 1 cluster + 2.9% noise; eps 0.3 → 14 fragments (silhouette −0.061) |
| Curry off-the-dribble share | 24.2% vs 7.7% for the rest of the NBA |
| Curry off-the-dribble 3P% | 46.8% vs 31.9% |

## Contents
- `Curry_Three_Point_Clustering.ipynb`: full analysis, runs in Google Colab (Runtime → Run all), with an ipywidgets demo
- `figures/`: charts exported from the notebook
- `Deliverables/`: presentation (.pptx), speaker notes, Q&A prep, individual reflection, photo credits
- `_build/`: scripts that generate the deck and PDFs

## Photo credits
Stephen Curry photos via Wikimedia Commons: Keith Allison (CC BY-SA 2.0) and Cyrus Saatsaz (CC BY-SA 4.0). Full links in `Deliverables/Photo_Credits.txt`.
