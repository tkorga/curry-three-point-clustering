import json, sys
from reportlab.lib.pagesizes import letter
from reportlab.lib.units import inch
from reportlab.lib import colors
from reportlab.lib.styles import ParagraphStyle
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, KeepTogether, Table, TableStyle

BLUE = colors.HexColor("#1D428A"); GOLD = colors.HexColor("#B8860B"); INK = colors.HexColor("#1A1A1A"); MUTED = colors.HexColor("#5A6470")
OUT = sys.argv[1]
reflection_draft = "--draft" in sys.argv

H_TITLE = ParagraphStyle("t", fontName="Helvetica-Bold", fontSize=20, leading=24, textColor=BLUE, spaceAfter=4)
H_SUB = ParagraphStyle("s", fontName="Helvetica", fontSize=10.5, leading=14, textColor=MUTED, spaceAfter=16)
H2 = ParagraphStyle("h2", fontName="Helvetica-Bold", fontSize=13, leading=16, textColor=BLUE, spaceBefore=12, spaceAfter=5)
H3 = ParagraphStyle("h3", fontName="Helvetica-Bold", fontSize=11, leading=14, textColor=INK, spaceBefore=9, spaceAfter=3)
BODY = ParagraphStyle("b", fontName="Helvetica", fontSize=10.5, leading=15, textColor=INK, spaceAfter=7)
BODY_R = ParagraphStyle("br", parent=BODY, fontName="Times-Roman", fontSize=12, leading=17.5, spaceAfter=9)
H2_R = ParagraphStyle("h2r", parent=H2, fontSize=12.5)
SMALL = ParagraphStyle("sm", fontName="Helvetica-Oblique", fontSize=9, leading=12, textColor=MUTED, spaceAfter=6)

def footer(label):
    def f(c, d):
        c.saveState(); c.setFont("Helvetica", 8.5); c.setFillColor(MUTED)
        c.drawString(0.9 * inch, 0.55 * inch, label)
        c.drawRightString(letter[0] - 0.9 * inch, 0.55 * inch, f"Page {d.page}")
        c.restoreState()
    return f

def doc(path, label):
    return SimpleDocTemplate(path, pagesize=letter, leftMargin=0.9 * inch, rightMargin=0.9 * inch,
                             topMargin=0.85 * inch, bottomMargin=0.85 * inch, title=label, author="Tigistu Korga")

def paras(text, style=BODY):
    return [Paragraph(p.replace("\n", "<br/>"), style) for p in text.split("\n\n")]

# ---------------- Speaker notes ----------------
def speaker_notes():
    notes = json.load(open("notes.json"))
    d = doc(f"{OUT}/Speaker_Notes.pdf", "Speaker Notes: What Kind of Three Is It?")
    s = [Paragraph("Speaker Notes", H_TITLE),
         Paragraph("What Kind of Three Is It? Clustering Stephen Curry's three-point shots · Tigistu Korga · Class Project 03 · Presentation Dec 18, 2026", H_SUB)]
    rows = [["#", "Slide", "Time"]] + [[str(i + 1), n["title"], n["time"]] for i, n in enumerate(notes)] + [["", "Total (before questions)", "about 10 min"]]
    t = Table(rows, colWidths=[0.4 * inch, 4.6 * inch, 1.5 * inch])
    t.setStyle(TableStyle([("FONT", (0, 0), (-1, 0), "Helvetica-Bold", 9.5), ("FONT", (0, 1), (-1, -1), "Helvetica", 9.5),
        ("FONT", (0, -1), (-1, -1), "Helvetica-Bold", 9.5), ("TEXTCOLOR", (0, 0), (-1, 0), colors.white),
        ("BACKGROUND", (0, 0), (-1, 0), BLUE), ("ROWBACKGROUNDS", (0, 1), (-1, -2), [colors.white, colors.HexColor("#F1F4F9")]),
        ("LINEBELOW", (0, -2), (-1, -2), 0.6, MUTED), ("BOTTOMPADDING", (0, 0), (-1, -1), 4), ("TOPPADDING", (0, 0), (-1, -1), 4)]))
    s += [t, Spacer(1, 6), Paragraph("Tip: the big numbers on each slide are the ones to say out loud. Everything else is backup if someone asks.", SMALL)]
    for i, n in enumerate(notes):
        block = [Paragraph(f"Slide {i + 1} · {n['title']}  <font color='#5A6470' size='9.5'>({n['time']})</font>", H2)]
        block += paras(n["notes"])
        s.append(KeepTogether(block[:2])); s += block[2:]
    d.build(s, onFirstPage=footer("Speaker notes · Curry 3PT clustering"), onLaterPages=footer("Speaker notes · Curry 3PT clustering"))

# ---------------- Q&A ----------------
QA = [
 ("Project design", [
  ("Why is this a clustering problem and not classification?",
   "There are no labels that say what type of three-pointer a shot is. I wanted the algorithm to discover the shot types from the data itself, which is unsupervised learning."),
  ("Why did you train on other players and not on Curry?",
   "After cleaning, Curry has only 450 three-point attempts, far below the 10,000-point requirement. So I learned the shot types from 10,000 threes by other players, then treated Curry's shots as unseen data. This also makes the comparison fair, because Curry's own shots did not shape the clusters."),
  ("Why 10,000 shots and not all 32,574 non-Curry threes?",
   "10,000 meets the requirement and keeps the models fast to run. Agglomerative clustering and silhouette scores get slow on very large data. It is a random sample with random_state 42, so it is reproducible. After training, I assigned all 32,574 non-Curry threes to the clusters to compute the league shares and percentages."),
  ("Why only three features?",
   "Each one answers a simple question about the shot: where (shot distance), how open (closest defender distance) and how it was created (dribbles). They are easy to explain, and they describe the shot itself, not the result."),
  ("Why didn't you use whether the shot went in as a feature?",
   "If I used made or missed, the clusters would partly be 'makes' and 'misses' instead of shot types. I kept it out and only used it afterwards to compute three-point percentage for each cluster. That makes the percentage comparison an independent check."),
  ("Where does the data come from, and does it cover the full season?",
   "It is the NBA Shot Logs 2014-15 dataset on Kaggle. It covers 904 games from October 28, 2014 to March 4, 2015, so it is only part of the season."),
 ]),
 ("Preprocessing", [
  ("Why did you remove 872 three-pointers?",
   "They were recorded closer than 22 feet. The shortest three on an NBA court is about 22 feet in the corner, so those rows must be recording errors. That was 2.6 percent of three-point attempts. Long shots, including half-court heaves, are real, so I kept them. Curry lost 6 shots this way."),
  ("Why did you scale the features?",
   "All three algorithms use distances. Without scaling, the feature with the biggest spread would dominate. StandardScaler turns each feature into z-scores with mean 0 and standard deviation 1. I fit the scaler on the training sample only and used the same scaler for Curry's shots, so nothing from the unseen data leaked into training."),
  ("Dribbles are very skewed (median 0, max 30). Is that a problem?",
   "Yes, it is a limitation. Shots with many dribbles are far away from everything after scaling, so dribbles have a strong effect on the distances. A log transform could reduce that. I kept the preprocessing simple so the results are easy to explain, and I list this as a limitation."),
 ]),
 ("K-Means and choosing K", [
  ("How did you choose K = 4?",
   "I used the elbow plot and the silhouette score together. The inertia curve bends around K = 4, and the silhouette score goes back up to 0.481 at K = 4 before dropping sharply to 0.291 at K = 5."),
  ("K = 2 had a higher silhouette (0.570). Why not use it?",
   "Two groups are too few to describe different types of three-pointers. Silhouette is one guide, not the only one. K = 4 still has good separation and gives four groups that make sense in basketball terms."),
  ("What does the silhouette score mean?",
   "For each point it compares how close it is to its own cluster with how close it is to the nearest other cluster. It goes from -1 to 1. Higher means points fit their own cluster well and are far from the others. A negative value means many points are closer to another cluster."),
  ("How did you name the clusters?",
   "I looked at each cluster center in original units. For example, one center has about 9 dribbles, so I called it off-the-dribble. Another has the defender about 11.6 feet away, so I called it wide-open. The names are my interpretation of the centers."),
  ("What are the weaknesses of K-Means here?",
   "K-Means assumes roughly round clusters and can struggle with groups of very different sizes. The deep three cluster is small (144 shots in the training sample). The results also depend on scaling and the random start, which is why I used k-means++ with n_init = 10 and a fixed seed."),
 ]),
 ("Ward and DBSCAN", [
  ("Why do K-Means and Ward agree so much (85.6%)?",
   "Ward linkage merges the two clusters that increase within-cluster variance the least. That is the same quantity K-Means tries to keep small, so they often find similar groups. Two different methods agreeing gives me more confidence that the groups are real."),
  ("Why did DBSCAN find only one cluster?",
   "DBSCAN separates clusters by empty, low-density space. NBA three-pointers form one continuous dense cloud. With eps 0.5, 95.5 percent of shots have their 10th nearest neighbor within that distance, so almost everything connects into one cluster and only 2.9 percent of shots are noise."),
  ("Then why did a smaller eps give 14 clusters?",
   "Dribbles are whole numbers, so after scaling the shots sit in thin layers, one per dribble count. With eps 0.3, DBSCAN cannot bridge the gap between layers, so it splits the data into fragments. The silhouette was -0.061, which means those fragments are not meaningful clusters."),
  ("How did you choose min_samples and eps?",
   "I fixed min_samples at 10 and used the k-distance plot, which sorts every shot by the distance to its 10th nearest neighbor. Then I tried several eps values (0.2 to 1.0) and compared the number of clusters, noise percent and silhouette."),
  ("Is DBSCAN a bad algorithm, then?",
   "No. It just does not fit this data. It works well when clusters are separated by gaps or have unusual shapes. Here the useful result from DBSCAN is the lesson that the data has no gaps."),
 ]),
 ("Curry results", [
  ("How did you put Curry's shots into clusters?",
   "I transformed his shots with the same scaler and used K-Means predict(), which assigns each shot to the nearest centroid. I used K-Means for this because Ward and DBSCAN in scikit-learn cannot label new points without retraining."),
  ("What is the main finding?",
   "24.2 percent of Curry's threes are off-the-dribble, compared with 7.7 percent for the rest of the NBA, about three times the league share. He also makes them at 46.8 percent compared with 31.9 percent for the league."),
  ("Is the difference statistically significant?",
   "I did not run a formal test in the notebook, so I describe it as a descriptive result. If I tested it, I would use a two-proportion test or a chi-square test on Curry's cluster counts against the league's. The off-the-dribble share difference is large (109 of 450 shots versus 7.7 percent), but the per-cluster shooting percentages rest on small samples."),
  ("Can you trust Curry's 16.7 percent on deep threes?",
   "No. He has only 6 deep threes in this data, so that number could change a lot with a few more shots."),
  ("Does few dribbles mean catch-and-shoot?",
   "Not for sure. The data has no play type, so a shot with 0 dribbles is probably a catch-and-shoot, but I cannot prove it."),
  ("Does this show why Curry is a great shooter?",
   "No. It is descriptive, not causal. It shows what kinds of threes he takes and how often they go in, not why."),
 ]),
 ("Visuals, demo and next steps", [
  ("What is PCA doing in your plots?",
   "Only visualization. The clustering uses all three scaled features. PCA squeezes them into two dimensions so I can draw them. PC1 and PC2 together explain 72.1 percent of the variance, so the 2-D picture is a good but not perfect view."),
  ("How does the demo work?",
   "It does not retrain anything. The sliders describe a new shot (distance, defender distance, dribbles). The notebook scales it with the fitted scaler, calls kmeans.predict, and draws the shot as a star on the PCA plot. You can show Curry, the rest of the NBA, or both."),
  ("What would you do with more time?",
   "Use several seasons to see how Curry's shot mix changed over his career, and add court coordinates to show where each type of shot is taken. I would also try a log transform on dribbles."),
  ("Why random_state = 42?",
   "It fixes the random sample and the K-Means starts, so anyone who runs the notebook gets the same numbers."),
 ]),
]

def qa():
    d = doc(f"{OUT}/Professor_QA_Prep.pdf", "Professor Q&A Prep: Curry 3PT Clustering")
    total = sum(len(q) for _, q in QA)
    s = [Paragraph("Professor Q&amp;A Prep", H_TITLE),
         Paragraph(f"{total} likely questions with short answers, grouped by topic. All numbers come from the executed notebook.", H_SUB)]
    k = 1
    for sec, qs in QA:
        s.append(Paragraph(sec, H2))
        for q, a in qs:
            s.append(KeepTogether([Paragraph(f"Q{k}. {q}", H3), Paragraph(a, BODY)])); k += 1
    s.append(Spacer(1, 8))
    s.append(Paragraph("Key numbers to remember", H2))
    nums = [["Usable threes", "33,024 (872 under 22 ft removed)"], ["Training sample", "10,000 non-Curry threes, seed 42"],
            ["Curry (unseen)", "450 threes"], ["K-Means K = 4", "silhouette 0.481"], ["Ward K = 4", "silhouette 0.457, 85.6% agreement"],
            ["DBSCAN eps 0.5", "1 cluster, 2.9% noise"], ["DBSCAN eps 0.3", "14 clusters, silhouette -0.061"],
            ["Off-the-dribble share", "Curry 24.2% vs league 7.7%"], ["Off-the-dribble 3P%", "Curry 46.8% vs league 31.9%"],
            ["Overall 3P%", "Curry 42.0% vs league 35.1%"], ["PCA (PC1 + PC2)", "72.1% of variance"]]
    t = Table(nums, colWidths=[2.2 * inch, 4.3 * inch])
    t.setStyle(TableStyle([("FONT", (0, 0), (0, -1), "Helvetica-Bold", 9.5), ("FONT", (1, 0), (1, -1), "Helvetica", 9.5),
        ("ROWBACKGROUNDS", (0, 0), (-1, -1), [colors.white, colors.HexColor("#F1F4F9")]), ("BOTTOMPADDING", (0, 0), (-1, -1), 4), ("TOPPADDING", (0, 0), (-1, -1), 4)]))
    s.append(t)
    d.build(s, onFirstPage=footer("Q&A prep · Curry 3PT clustering"), onLaterPages=footer("Q&A prep · Curry 3PT clustering"))
    return total

# ---------------- Reflection ----------------
def reflection():
    R = json.load(open("reflection.json"))
    name = "Reflection_DRAFT.pdf" if reflection_draft else "Individual_Reflection.pdf"
    d = doc(f"{OUT}/{name}", "Individual Reflection: Clustering Stephen Curry's Three-Point Shots")
    s = [Paragraph("Individual Reflection", H_TITLE),
         Paragraph("Clustering Stephen Curry's Three-Point Shots · Tigistu Korga · Machine Learning, Class Project 03 · Fall 2026", H_SUB)]
    for sec in R:
        s.append(Paragraph(sec["heading"], H2_R))
        s += paras(sec["text"], BODY_R)
    d.build(s, onFirstPage=footer("Individual reflection"), onLaterPages=footer("Individual reflection"))
    words = sum(len(sec["text"].split()) for sec in R)
    return name, words

if __name__ == "__main__":
    speaker_notes(); n = qa(); r = reflection()
    print("Q&A questions:", n, "| reflection:", r)
