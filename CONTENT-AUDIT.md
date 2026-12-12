# AI Timeline content review

Expanded 13 December 2026

## Scope

The starting collection contained 175 stops and 217 source listings. The review retained 160 original stops and added 33 research and model milestones (references 176–208). This edition includes 193 stops and 252 source listings, plus two anecdote references. Fifteen original stops were excluded. Reference numbers stay fixed even as the ride order changes.

A stop can directly document AI research, a model or algorithm, a dataset, an evaluation, a working AI system or the field’s development. Applications qualify when the subject is the AI method and its evaluation. Six foundational works also qualify through documented uses in machine learning or robotics. Each links to a later AI example and includes a short contribution note. The remaining exclusions are listed below.

The 27 starred choices represent editorial judgments about lasting changes to research methods, evaluation or adoption. Each includes a reason and a link to a subsequent example. Recency, vendor claims and high scores alone do not qualify. Related work shows context. It need not share authors, release dates or affiliations with the main event.

## What was checked

- Each original entry and its links were screened for direct relevance. Source checks use available title pages, publisher records, abstracts, indexed excerpts, reprints and organization reports. Some full texts and scans were inaccessible. A bibliographic check covers identification of a work and available metadata. It cannot confirm every claim in the text.
- The 107 arXiv references cover 103 distinct identifiers. The titles, original submission dates and displayed names were compared with arXiv. Long bylines may be abbreviated. The older test fixture covers only part of the collection. The repository’s submission date takes priority over the month embedded in an identifier, as in [CLIP](https://arxiv.org/abs/2103.00020).
- Project contributors, paper bylines and organizations are different kinds of credit. No legal ownership has been inferred. An abbreviated index entry does not prove an authorship dispute. The publisher’s byline takes precedence. The [MYCIN paper](https://www.sciencedirect.com/science/article/abs/pii/0010480973900293) is one example.
- The [Transformer conference paper](https://papers.neurips.cc/paper/2017/file/3f5ee243547dee91fbd053c1c4a845aa-Paper.pdf#page=1) explains the equal contributions. A [historical survey](https://www.jmlr.org/papers/volume18/17-468/17-468.pdf#page=14) puts backpropagation in context.
- First-party results are attributed to their developers. This review did not reproduce experiments, verify every institutional affiliation, settle priority disputes or establish peer review from an arXiv listing. Source availability can change.
- A correction should give the stable reference, identify the exact claim, and link a publisher record or original document. Retain the old URL when the new one documents a separate version. When the evidence cannot establish a credit, qualify or remove it.

## Frontier expansion

The 2025–26 section now includes 47 milestones. Selection favors documented advances in training, architecture, interpretability, agent behavior, evaluation and reproducibility. Releases and demonstrations are labeled separately from research papers. Results are attributed to their source, and model claims have not been independently replicated. The lab filter uses the credited organizations. A model mentioned only in another lab’s evaluation does not count as that model developer’s work.

Three additional highlights link an idea to a concrete follow-up. DeepSeekMath’s GRPO leads to R1, R1 leads to the Anthropic reasoning-trace study, and Anthropic’s feature extraction work leads to its circuit tracing studies. Neither the list nor the highlight selection is an overall ranking.

## Exclusions

| Original reference | Original title | Reason for exclusion |
| --- | --- | --- |
| 1 | Homer imagines intelligent machines | Literary image of automata |
| 2 | Pāṇini turns grammar into rules | Formal grammar in linguistics |
| 3 | Aristotle studies valid reasoning | Classical logic |
| 4 | Al-Jazari documents mechanical automata | Mechanical clockwork |
| 5 | Llull combines ideas by rule | Medieval combinatorics |
| 6 | Can reasoning become calculation? | Philosophy of calculation |
| 7 | Bayes works backwards from evidence | Probability theory |
| 8 | A design for a programmable machine | General computing hardware |
| 9 | Lovelace looks beyond arithmetic | Notes on a general-purpose computer |
| 10 | Boole gives logic an algebra | Boolean algebra |
| 11 | The word “robot” enters fiction | Literary origin of a term |
| 12 | Von Neumann proves minimax | Game theory |
| 13 | Gödel finds limits to formal proof | Mathematical logic |
| 14 | Church defines effective calculation | Computability theory |
| 15 | Turing describes a universal machine | Universal computation |

## Milestones in ride order

The table lists original reference numbers, dates, current titles and links. Stars indicate the selected breakthroughs. “Metadata” marks sources conservatively limited to bibliographic checks. The timeline includes edition-specific bylines and additional context.

| Ref | Date | Milestone | References | Review notes |
| --- | --- | --- | --- | --- |
| 16 | Dec 1943 | ★ A mathematical model of a neuron | [Paper](https://link.springer.com/article/10.1007/BF02478259) | The paper predates the name artificial intelligence. It is included for its explicit computational model of a neural network. |
| 17 | Jul 1948 | Shannon measures uncertainty | [Paper](https://web.mit.edu/6.441/spring05/reading/shannon1948.pdf) · [Paper](https://doi.org/10.1007/BF00116251) | The ID3 decision tree uses Shannon entropy to choose a question. It favors the split that reduces uncertainty about the correct label the most, on average. See #52.  |
| 18 | 1948 | Wiener connects feedback and intelligent machines | [Book](https://mitpress.mit.edu/9780262230070/cybernetics/) · [Further reading](https://www.cds.caltech.edu/~murray/books/AM08/pdf/am08-ipad_28Sep12.pdf#page=23) | Cybernetics helped shape robotics. A mobile robot can compare its position with a planned path and use sensor feedback to correct its course as it moves. See #34. The book first appeared in 1948. MIT Press lists the 1961 second edition. Feedback control predates Wiener’s book. |
| 19 | 1948 | Turing proposes educating machines | [Metadata · Report reprint](https://academic.oup.com/book/42030/chapter/355746030) | The year refers to Turing’s National Physical Laboratory report. The linked book chapter is a later edition. |
| 20 | 1949 | Hebb proposes a rule for learning | [Metadata · Book](https://openlibrary.org/books/OL6062362M/The_organization_of_behavior) · [Lecture notes](https://faculty.etsu.edu/knisleyj/neural/learn.htm) | Hebbian learning turns that idea into a way to update weights in artificial networks. A classic Hopfield network can use it to store patterns and recall one from a partial cue. See #49. Hebb proposed a biological mechanism. Researchers later developed several mathematical learning rules inspired by it. |
| 21 | Mar 1950 | Shannon lays out computer chess | [Paper](https://d1yx3ys82bpsa0.cloudfront.net/chess/programming-a-computer-for-playing-chess.shannon.062303002.pdf) |  |
| 22 | Oct 1950 | ★ Turing asks how to test a thinking machine | [Paper](https://academic.oup.com/mind/article/LIX/236/433/986238) |  |
| 23 | 1951 | SNARC simulates learning in a maze | [Metadata · Thesis](https://people.csail.mit.edu/brooks/idocs/Marvin_Minsky_PhD_Princeton_1953_1954.pdf) | Minsky’s 1954 thesis credits Dean Edmonds Jr. as a collaborator on the 1951 machine. Only Minsky authored the thesis. |
| 24 | Aug 1955 | A proposal names artificial intelligence | [Proposal](https://www-formal.stanford.edu/jmc/history/dartmouth/dartmouth.html) | McCarthy is associated with the name of the field. All four signatories share credit for the proposal. |
| 25 | Jun–Aug 1956 | ★ The Dartmouth summer project begins | [History](https://ai.dartmouth.edu/founding-and-future-ai) · [History](https://rodsmith.nz/wp-content/uploads/Histroy_of_Dartmouth-summer-workshop.pdf) | The four names identify the organizers. Attendance varied over the summer, and accounts of who was present on specific dates may differ. |
| 26 | Sep 1956 | ★ Logic Theorist searches for proofs | [Report](https://iiif.library.cmu.edu/file/Simon_box00006_fld00406_bdl0001_doc0001/Simon_box00006_fld00406_bdl0001_doc0001.pdf) · [Journal record](https://apice.unibo.it/bin/view/Publication/LogitheoristTit2?language=en) | Newell and Simon signed the report. Shaw worked on the program. The linked RAND report is dated June 1956, ahead of the September journal publication. |
| 27 | Jan 1957 | ★ Rosenblatt introduces the perceptron | [Metadata · Report](https://bpb-us-e2.wpmucdn.com/websites.umass.edu/dist/a/27637/files/2016/03/rosenblatt-1957.pdf) · [Metadata · Paper](https://pubmed.ncbi.nlm.nih.gov/13602029/) | The report and the later journal article describe related work by Rosenblatt. This date marks the report, not the construction of a physical machine. |
| 28 | Jul 1959 | A checkers program improves with play | [Metadata · Paper](https://doi.org/10.1147/rd.33.0210) |  |
| 29 | Apr 1960 | Lisp makes symbols easy to manipulate | [Paper](https://www.cs.cmu.edu/~crary/819-f09/McCarthy60.pdf) |  |
| 30 | Aug 1960 | ADALINE learns from the size of an error | [Metadata · Paper](https://ntrl.ntis.gov/NTRL/dashboard/searchResults/titleDetail/AD241531.xhtml) · [Index](https://isl.stanford.edu/~widrow/publications.html) |  |
| 31 | Nov 1963 | A stack of matchboxes learns tic-tac-toe | [Paper](https://gwern.net/doc/reinforcement-learning/model-free/1963-michie.pdf) |  |
| 32 | 1965 | DENDRAL brings expert knowledge to chemistry | [History](https://web.mit.edu/skendig/Public/Classes/Classes/STS.035/w07-lederberg1.pdf) · [History](https://cs.stanford.edu/people/eaf/wordpress/eaf-commentary/) | The date marks the start of a multi-year project. The listed contributors joined at different stages. The linked accounts are retrospective. |
| 33 | Jan 1966 | ★ ELIZA holds a typed conversation | [Paper](https://doi.org/10.1145/365153.365168) · [Story](https://spectrum.ieee.org/why-people-demanded-privacy-to-confide-in-the-worlds-first-chatbot) |  |
| 34 | 1966 | Shakey begins to navigate the world | [History](https://www.sri.com/hoi/shakey-the-robot/) |  |
| 35 | 1966 | Machine translation faces a reality check | [Report](https://nap.nationalacademies.org/resource/alpac_lm/ARC000005.pdf) |  |
| 36 | Jan 1967 | Nearest neighbors classify by example | [Paper](https://gwern.net/doc/ai/nn/retrieval/1967-cover.pdf) | Cover and Hart analyzed the classifier’s error rates. The paper does not establish that they invented the nearest-neighbor rule. |
| 37 | Jul 1968 | ★ A* searches for a path | [Metadata · Paper](https://ai.stanford.edu/~nilsson/OnlinePubs-Nils/PublishedPapers/astar.pdf) |  |
| 38 | 1969 | A book exposes the limits of simple perceptrons | [Book](https://mitpress.mit.edu/9780262630221/perceptrons/) | The publisher links to a later edition of the 1969 book. Its conclusions apply to specific architectures. A wider claim that this book alone caused a research slowdown is unconfirmed. |
| 39 | 1970 | Linnainmaa describes reverse-mode differentiation | [Paper](https://papers.baulab.info/papers/also/Linnainmaa-1976.pdf) · [Survey](https://www.jmlr.org/papers/volume18/17-468/17-468.pdf#page=14) | Neural networks use the same principle in backpropagation. A backward pass computes how the training loss changes with each weight, giving the optimizer a direction for improvement. See #54. The 1970 date refers to Linnainmaa’s master’s thesis. His journal paper followed in 1976. Several researchers contributed to reverse differentiation and its use in neural networks. |
| 40 | Oct 1971 | An early network grows layer by layer | [Paper](https://gmdh.net/articles/history/polynomial.pdf) |  |
| 41 | 1971 | STRIPS turns goals into plans | [Paper](https://ai.stanford.edu/~nilsson/OnlinePubs-Nils/PublishedPapers/strips.pdf) |  |
| 42 | Jan 1972 | SHRDLU connects words to a world | [Metadata · Paper](https://www.sciencedirect.com/science/article/pii/0010028572900023) |  |
| 43 | 1972 | Prolog supports automated reasoning | [Metadata · History](https://doi.org/10.1145/154766.155362) | Colmerauer and Roussel wrote the retrospective. Kowalski’s contributions to logic programming are distinct from that paper’s byline. |
| 44 | 1973 | The Lighthill report challenges AI’s promises | [Report](https://www.aiai.ed.ac.uk/events/lighthill1973/lighthill.pdf) · [History](https://www.ll.mit.edu/sites/default/files/publication/doc/2022-10/Artificial%20Intelligence%20Short%20History%2C%20Present%20Developments%2C%20and%20Future%20Outlook%20-%20Final%20Report%20-%20Martinez_.pdf) | The report concerned UK research. Funding changes had several causes, and the start and end of the AI winter are approximate. |
| 45 | Dec 1973 | MYCIN explains medical recommendations | [Metadata · Paper](https://www.sciencedirect.com/science/article/abs/pii/0010480973900293) · [Index](https://pubmed.ncbi.nlm.nih.gov/4589706/) | The publisher lists five authors, including Stanley N. Cohen. Shorter index excerpts may omit a name. The byline here follows the publisher. |
| 46 | 1975 | Holland develops genetic algorithms | [Metadata · Book](https://www.si.edu/object/adaptation-natural-and-artificial-systems-introductory-analysis-applications-biology-control-and%3Asiris_sil_63236) |  |
| 47 | 1977 | EM learns from incomplete data | [Paper](https://academic.oup.com/jrsssb/article/39/1/1/7027539) · [Further reading](https://simbios.stanford.edu/svn/bhmm/references/em-gentle-tutorial.pdf) · [Survey](https://mayagupta.org/publications/EMbookGuptaChen2010.pdf#page=69) | EM trains models with hidden variables. In Gaussian mixture models, it learns clusters without labels. In hidden Markov models, it can learn from speech without knowing the exact sequence of hidden states. See #57. Dempster, Laird and Rubin published a general framework in 1977. Special cases, including the Baum–Welch method for hidden Markov models, were already in use. |
| 48 | 1980 | The neocognitron recognizes shifted patterns | [Metadata · Paper](https://pubmed.ncbi.nlm.nih.gov/7370364/) |  |
| 49 | Apr 1982 | Hopfield builds an associative memory | [Paper](https://pubmed.ncbi.nlm.nih.gov/6953413/) |  |
| 50 | Sep 1982 | R1 shows expert systems at work | [Metadata · Paper](https://www.sciencedirect.com/science/article/pii/0004370282900212) |  |
| 51 | 1985 | Boltzmann machines learn hidden patterns | [Paper](https://www.cs.utoronto.ca/~hinton/absps/cogscibm.pdf) |  |
| 52 | Mar 1986 | ID3 learns a tree of questions | [Metadata · Paper](https://doi.org/10.1007/BF00116251) |  |
| 53 | Sep 1986 | Belief networks propagate evidence | [Metadata · Paper](https://www.sciencedirect.com/science/article/pii/000437028690072X) |  |
| 54 | Oct 1986 | ★ Backpropagation trains hidden layers | [Metadata · Paper](https://www.nature.com/articles/323533a0) · [Book](https://mitpress.mit.edu/9780262680530/parallel-distributed-processing-volume-1/) · [Survey](https://www.jmlr.org/papers/v18/17-468.html) | The 1986 paper popularized backpropagation for learning representations. Priority depends on whether one means reverse differentiation or its use in neural networks. Earlier contributions include work by Linnainmaa and Werbos. |
| 55 | Aug 1988 | A learner predicts its next prediction | [Paper](https://doi.org/10.1007/BF00115009) |  |
| 56 | 1988–1993 | Expert systems enter a second AI winter | [History](https://www.ll.mit.edu/sites/default/files/publication/doc/2022-10/Artificial%20Intelligence%20Short%20History%2C%20Present%20Developments%2C%20and%20Future%20Outlook%20-%20Final%20Report%20-%20Martinez_.pdf) | The period is approximate. This is a retrospective description of a downturn in parts of the AI industry. Research continued throughout it. |
| 57 | Feb 1989 | Hidden Markov models help decode speech | [Metadata · Survey](https://www.ee.columbia.edu/~dpwe/e6820/papers/Rabiner89-hmm.pdf) | This is a tutorial on speech recognition. Earlier researchers developed hidden Markov models over many years. |
| 58 | Dec 1989 | A network reads handwritten ZIP codes | [Metadata · Paper](https://henriquetmaia.github.io/pdf/papers/lecun1989.pdf) |  |
| 59 | Jun 1990 | Translation learns from bilingual text | [Paper](https://aclanthology.org/www.mt-archive.info/90/CL-1990-Brown.pdf) |  |
| 60 | May 1992 | ★ Q-learning puts a value on actions | [Metadata · Paper](https://www.gatsby.ucl.ac.uk/~dayan/papers/cjch.pdf) | Watkins described Q-learning in his 1989 thesis. Watkins and Dayan jointly authored the 1992 convergence paper. |
| 61 | 1992 | REINFORCE learns a policy directly | [Paper](https://doi.org/10.1007/BF00992696) |  |
| 62 | 1994 | TD-Gammon learns through self-play | [Metadata · Paper](https://bkgm.com/articles/tesauro/TDGammonAchievesMasterLevelPlay.pdf) |  |
| 63 | Sep 1995 | Support-vector machines widen the margin | [Paper](https://homepages.math.uic.edu/~lreyzin/papers/cortes95.pdf) |  |
| 64 | May 1997 | ★ Deep Blue defeats Garry Kasparov | [History](https://www.ibm.com/history/deep-blue) · [Metadata · Paper](https://www.sciencedirect.com/science/article/pii/S0004370201001291) · [Story](https://www.wired.com/story/deep-blue-bug/) | The explanation that a bug caused an unusual move comes from a team member’s later recollection. Allegations of human assistance remain unproven. |
| 65 | Aug 1997 | AdaBoost combines weak predictors | [Metadata · Paper](https://www.sciencedirect.com/science/article/pii/S002200009791504X) | This date marks the journal article. The authors presented earlier work on boosting in 1995. |
| 66 | Nov 1997 | ★ LSTM gives networks a longer memory | [Metadata · Paper](https://pubmed.ncbi.nlm.nih.gov/9377276/) | These credits cover the original LSTM paper. Later variants added features such as a forget gate. |
| 67 | Nov 1998 | LeNet-5 reads documents | [Metadata · Paper](https://proceedingsoftheieee.ieee.org/gradient-based-learning-applied-to-document-recognition/) |  |
| 68 | Jun 2001 | Conditional random fields label sequences | [Paper](https://nlp.cs.nyu.edu/nycnlp/lafferty01conditional.pdf) |  |
| 69 | Oct 2001 | Random forests combine decision trees | [Manuscript](https://www.stat.berkeley.edu/~breiman/randomforest2001.pdf) · [Paper](https://link.springer.com/article/10.1023/A:1010933404324) | The linked manuscript is dated January 2001. October marks publication in Machine Learning. |
| 70 | Jan 2003 | LDA uncovers topics in documents | [Paper](https://www.jmlr.org/papers/volume3/blei03a/blei03a.pdf) |  |
| 71 | Feb 2003 | A neural model predicts the next word | [Paper](https://www.jmlr.org/papers/v3/bengio03a.html) |  |
| 72 | Oct 2005 | Stanley finishes a desert race | [Paper](https://cs.stanford.edu/people/dstavens/jfr06/thrun_etal_jfr06.pdf) | The race took place in 2005. The team’s technical account followed in 2006. |
| 73 | Jul 2006 | Deep networks learn one layer at a time | [Metadata · Paper](https://pubmed.ncbi.nlm.nih.gov/16764513/) |  |
| 74 | Nov 2006 | NVIDIA announces CUDA | [History](https://blogs.nvidia.com/blog/20-years-cuda/) · [Guide](https://docs.nvidia.com/cuda/cuda-programming-guide/01-introduction/introduction.html) · [Paper](https://papers.nips.cc/paper/2012/hash/c399862d3b9d6b76c8436e924a68c45b-Abstract.html) | Neural networks repeat similar calculations across large arrays of numbers. In 2012, the AlexNet team used CUDA on two GPUs to train the image classifier that won the ImageNet challenge. See #79.  |
| 75 | Jun 2009 | ★ ImageNet gives vision research a shared dataset | [Metadata · Paper](https://svl.stanford.edu/assets/publications/pdfs/ImageNet_CVPR2009.pdf) | The database paper and the later recognition challenge are distinct. ImageNet’s construction also depended on many annotators. |
| 76 | Feb 2011 | Watson wins Jeopardy! | [History](https://www.ibm.com/new/product-blog/from-checkers-to-chess-a-brief-history-of-ibm-ai) · [Paper](https://research.ibm.com/publications/building-watson-an-overview-of-the-deepqa-project) |  |
| 77 | Jun 2012 | A neural network learns to detect faces | [Paper](https://research.google/pubs/building-high-level-features-using-large-scale-unsupervised-learning/) |  |
| 78 | Nov 2012 | Deep networks improve speech recognition | [Survey](https://www.cs.toronto.edu/~hinton/absps/DNN-2012-proof.pdf) |  |
| 79 | Dec 2012 | ★ AlexNet changes computer vision | [Paper](https://papers.nips.cc/paper/2012/hash/c399862d3b9d6b76c8436e924a68c45b-Abstract.html) | The paper describes both the contest result and earlier experiments. AlexNet built on prior convolutional networks and GPU research. |
| 80 | Jan 2013 | Word2vec maps words into a shared space | [Preprint](https://arxiv.org/abs/1301.3781) |  |
| 81 | Dec 2013 | Deep Q-learning plays Atari from pixels | [Preprint](https://arxiv.org/abs/1312.5602) · [Metadata · Paper](https://www.nature.com/articles/nature14236) | The 2013 preprint and 2015 Nature paper have different author lists and experimental scope. |
| 82 | Dec 2013 | Variational autoencoders learn to generate | [Preprint](https://arxiv.org/abs/1312.6114) |  |
| 83 | Jun 2014 | ★ GANs train a generator against a discriminator | [Preprint](https://arxiv.org/abs/1406.2661) · [Paper](https://papers.nips.cc/paper_files/paper/2014/hash/f033ed80deb0234979a61f95710dbe25-Abstract.html) | The preprint and conference paper use slightly different titles for the same research. |
| 84 | Sep 2014 | ★ Attention helps a translator look back | [Preprint](https://arxiv.org/abs/1409.0473) | This paper developed attention for neural translation. Earlier uses of attention in other architectures make a single-inventor claim misleading. |
| 85 | Sep 2014 | Sequence-to-sequence learning translates text | [Preprint](https://arxiv.org/abs/1409.3215) |  |
| 86 | Dec 2014 | Deep Speech learns from sound to text | [Preprint](https://arxiv.org/abs/1412.5567) |  |
| 87 | Dec 2014 | Adam adapts the size of each update | [Preprint](https://arxiv.org/abs/1412.6980) |  |
| 88 | Feb 2015 | Batch normalization steadies training | [Preprint](https://arxiv.org/abs/1502.03167) · [Preprint](https://arxiv.org/abs/1607.06450) |  |
| 89 | Mar 2015 | Diffusion turns noise into an image | [Preprint](https://arxiv.org/abs/1503.03585) |  |
| 90 | May 2015 | U-Net outlines objects in medical images | [Preprint](https://arxiv.org/abs/1505.04597) |  |
| 91 | Jun 2015 | Faster R-CNN and YOLO locate objects | [Preprint](https://arxiv.org/abs/1506.01497) · [Preprint](https://arxiv.org/abs/1506.02640) | Two teams published separate detectors. Ross Girshick appears on both papers. The bylines below distinguish the teams. |
| 92 | Dec 2015 | ★ ResNet makes very deep networks trainable | [Preprint](https://arxiv.org/abs/1512.03385) |  |
| 93 | Jan 2016 | ★ AlphaGo combines intuition with search | [Paper](https://www.nature.com/articles/nature16961) · [History](https://deepmind.google/research/alphago/) | The January paper documents the match against Fan Hui. The victory over Lee Sedol came in March. |
| 94 | Sep 2016 | Graph networks learn from connections | [Preprint](https://arxiv.org/abs/1609.02907) · [Preprint](https://arxiv.org/abs/1710.10903) |  |
| 95 | Sep 2016 | WaveNet synthesizes sound sample by sample | [Preprint](https://arxiv.org/abs/1609.03499) |  |
| 96 | Sep 2016 | Neural translation moves into production | [Preprint](https://arxiv.org/abs/1609.08144) |  |
| 97 | Jan 2017 | Mixtures of experts scale up selectively | [Preprint](https://arxiv.org/abs/1701.06538) · [Preprint](https://arxiv.org/abs/2101.03961) · [Preprint](https://arxiv.org/abs/2401.04088) | Earlier mixture-of-experts work predates this paper. This milestone covers sparse gating at scale. Switch Transformers and Mixtral are later examples. |
| 98 | Jun 2017 | Learning from human preferences | [Preprint](https://arxiv.org/abs/1706.03741) · [Preprint](https://arxiv.org/abs/1909.08593) | Human feedback in learning predates this work. The first study used comparisons of behavior. The second applied related ideas to language models. |
| 99 | Jun 2017 | ★ Attention Is All You Need | [Preprint](https://arxiv.org/abs/1706.03762) · [Paper](https://papers.nips.cc/paper/2017/hash/3f5ee243547dee91fbd053c1c4a845aa-Abstract.html) | The conference paper credits all eight authors equally and says the order was randomized. Their contribution was the Transformer architecture. Attention mechanisms appeared in earlier work. The original byline spells Kaiser’s first name Łukasz. The arXiv metadata uses Lukasz. |
| 100 | Jul 2017 | PPO limits sudden changes in behavior | [Preprint](https://arxiv.org/abs/1707.06347) |  |
| 101 | Oct 2017 | AlphaGo Zero learns without human games | [Paper](https://www.nature.com/articles/550336a) · [Preprint](https://arxiv.org/abs/1712.01815) | AlphaGo Zero and AlphaZero were separate publications. The second study extended the approach beyond Go. |
| 102 | Feb 2018 | ELMo reads words in context | [Preprint](https://arxiv.org/abs/1802.05365) |  |
| 103 | Feb 2018 | Gender Shades exposes uneven error rates | [Paper](https://proceedings.mlr.press/v81/buolamwini18a) |  |
| 104 | Mar 2018 | Datasets get documentation | [Preprint](https://arxiv.org/abs/1803.09010) |  |
| 105 | Jun 2018 | GPT learns from text before specializing | [Paper](https://cdn.openai.com/research-covers/language-unsupervised/language_understanding_paper.pdf) · [Release](https://openai.com/index/language-unsupervised/) |  |
| 106 | Oct 2018 | ★ BERT learns from both directions | [Preprint](https://arxiv.org/abs/1810.04805) · [Preprint](https://arxiv.org/abs/1907.11692) |  |
| 107 | Dec 2018 | StyleGAN separates visual features by scale | [Preprint](https://arxiv.org/abs/1812.04948) |  |
| 108 | Feb 2019 | GPT-2 generates longer passages | [Report](https://cdn.openai.com/better-language-models/language_models_are_unsupervised_multitask_learners.pdf) | The report marks Radford and Wu as equal contributors and also marks Amodei and Sutskever as a second equal-contribution pair. |
| 109 | Oct 2019 | T5 expresses many tasks as text | [Preprint](https://arxiv.org/abs/1910.10683) |  |
| 110 | Oct 2019 | AlphaStar plays a real-time strategy game | [Metadata · Paper](https://www.nature.com/articles/s41586-019-1724-z) |  |
| 111 | Nov 2019 | MuZero learns enough of a world to plan | [Preprint](https://arxiv.org/abs/1911.08265) |  |
| 112 | Jan 2020 | Scaling laws describe predictable gains | [Preprint](https://arxiv.org/abs/2001.08361) |  |
| 113 | May 2020 | RAG lets a generator consult documents | [Preprint](https://arxiv.org/abs/2005.11401) |  |
| 114 | May 2020 | ★ GPT-3 learns tasks from a few examples | [Preprint](https://arxiv.org/abs/2005.14165) |  |
| 115 | Jun 2020 | ★ Denoising diffusion produces detailed images | [Preprint](https://arxiv.org/abs/2006.11239) |  |
| 116 | Sep 2020 | MMLU tests knowledge across subjects | [Preprint](https://arxiv.org/abs/2009.03300) |  |
| 117 | Oct 2020 | A Transformer reads an image in patches | [Preprint](https://arxiv.org/abs/2010.11929) |  |
| 118 | Nov 2020 | ★ AlphaFold2 predicts protein shapes | [Release](https://deepmind.google/blog/alphafold-a-solution-to-a-50-year-old-grand-challenge-in-biology/) · [Metadata · Paper](https://www.nature.com/articles/s41586-021-03819-2) | The 2020 date refers to the CASP14 assessment. The peer-reviewed methods paper followed in July 2021. |
| 119 | Feb 2021 | DALL·E creates images from captions | [Preprint](https://arxiv.org/abs/2102.12092) · [Preprint](https://arxiv.org/abs/2204.06125) |  |
| 120 | Feb 2021 | CLIP links images and words | [Preprint](https://arxiv.org/abs/2103.00020) |  |
| 121 | Mar 2021 | Researchers question the costs of larger models | [Metadata · Paper](https://doi.org/10.1145/3442188.3445922) | The four authors are credited under the names printed on the paper, including Shmargaret Shmitchell. |
| 122 | Jun 2021 | LoRA makes fine-tuning smaller | [Preprint](https://arxiv.org/abs/2106.09685) · [Preprint](https://arxiv.org/abs/2305.14314) |  |
| 123 | Jul 2021 | Codex writes programs from descriptions | [Preprint](https://arxiv.org/abs/2107.03374) |  |
| 124 | Aug 2021 | Stanford names the foundation model | [Preprint](https://arxiv.org/abs/2108.07258) |  |
| 125 | Dec 2021 | Latent diffusion reduces the cost of generation | [Preprint](https://arxiv.org/abs/2112.10752) |  |
| 126 | Jan 2022 | Step-by-step examples improve reasoning tasks | [Preprint](https://arxiv.org/abs/2201.11903) |  |
| 127 | Mar 2022 | ★ InstructGPT learns to follow requests | [Preprint](https://arxiv.org/abs/2203.02155) |  |
| 128 | Mar 2022 | Chinchilla recalculates the value of data | [Preprint](https://arxiv.org/abs/2203.15556) |  |
| 129 | Apr 2022 | PaLM trains across thousands of chips | [Preprint](https://arxiv.org/abs/2204.02311) |  |
| 176 | Apr 2022 | Anthropic trains for two human preferences | [Preprint](https://arxiv.org/abs/2204.05862) | First-party results. |
| 130 | May 2022 | FlashAttention moves less data | [Preprint](https://arxiv.org/abs/2205.14135) |  |
| 131 | Aug 2022 | Stable Diffusion reaches personal computers | [Release](https://stability.ai/news-updates/stable-diffusion-public-release) · [Preprint](https://arxiv.org/abs/2112.10752) | The release credits multiple collaborators. The authors of the latent diffusion paper are a separate credit. Neither list establishes ownership of the weights or training material. Developer account. |
| 132 | Oct 2022 | ReAct alternates reasoning and action | [Preprint](https://arxiv.org/abs/2210.03629) |  |
| 133 | Nov 2022 | ★ ChatGPT opens as a research preview | [Release](https://openai.com/index/chatgpt/) · [Preprint](https://arxiv.org/abs/2203.02155) | The InstructGPT paper explains a related training method. Its author list is not a full list of ChatGPT contributors. Developer account. |
| 134 | Dec 2022 | Whisper learns speech from web audio | [Preprint](https://arxiv.org/abs/2212.04356) |  |
| 135 | Dec 2022 | Constitutional AI uses written principles | [Preprint](https://arxiv.org/abs/2212.08073) |  |
| 136 | Feb 2023 | LLaMA broadens access to model weights | [Preprint](https://arxiv.org/abs/2302.13971) · [Preprint](https://arxiv.org/abs/2307.09288) · [Preprint](https://arxiv.org/abs/2407.21783) | The three papers concern different generations of Llama. Their contributor lists and conditions for using the models differ. |
| 137 | Mar 2023 | GPT-4 combines text and images | [Preprint](https://arxiv.org/abs/2303.08774) | OpenAI is the lead credit on the report. The contributors listed in the paper are a large team, and the report omits some technical details. |
| 138 | Apr 2023 | Segment Anything outlines objects on request | [Preprint](https://arxiv.org/abs/2304.02643) |  |
| 139 | May 2023 | DPO learns directly from preferred answers | [Preprint](https://arxiv.org/abs/2305.18290) |  |
| 140 | Jul 2023 | RT-2 links web knowledge to robot actions | [Preprint](https://arxiv.org/abs/2307.15818) |  |
| 141 | Sep 2023 | vLLM shares GPU memory more efficiently | [Preprint](https://arxiv.org/abs/2309.06180) |  |
| 142 | Oct 2023 | SWE-bench tests software repair | [Preprint](https://arxiv.org/abs/2310.06770) |  |
| 143 | Dec 2023 | Mamba revisits sequence models | [Preprint](https://arxiv.org/abs/2312.00752) |  |
| 144 | Dec 2023 | Gemini trains across media | [Preprint](https://arxiv.org/abs/2312.11805) |  |
| 177 | Jan 2024 | Mixtral routes tokens to pairs of experts | [Preprint](https://arxiv.org/abs/2401.04088) | This stop dates the paper describing the model. First-party results. |
| 145 | Jan 2024 | AlphaGeometry joins prediction with proof | [Metadata · Paper](https://www.nature.com/articles/s41586-023-06747-5) |  |
| 178 | Feb 2024 | ★ DeepSeekMath introduces GRPO | [Preprint](https://arxiv.org/abs/2402.03300) | First-party results. |
| 146 | Feb 2024 | Sora extends diffusion to video | [Report](https://openai.com/index/video-generation-models-as-world-simulators/) | Developer account. |
| 147 | Mar 2024 | Chatbot Arena compares anonymous answers | [Preprint](https://arxiv.org/abs/2403.04132) |  |
| 148 | May 2024 | SWE-agent designs tools for a coding model | [Preprint](https://arxiv.org/abs/2405.15793) |  |
| 179 | May 2024 | DeepSeek-V2 compresses attention memory | [Preprint](https://arxiv.org/abs/2405.04434) | First-party results. |
| 149 | May 2024 | AlphaFold 3 predicts molecular interactions | [Metadata · Paper](https://www.nature.com/articles/s41586-024-07487-w) |  |
| 150 | May 2024 | GPT-4o unifies voice, vision and text | [Release](https://openai.com/index/hello-gpt-4o/) | Developer account. |
| 180 | May 2024 | ★ Mapping concepts inside Claude 3 Sonnet | [Research paper](https://transformer-circuits.pub/2024/scaling-monosemanticity/) · [Research summary](https://www.anthropic.com/research/mapping-mind-language-model) | A feature can have several interpretations. The study examined one layer of one model. First-party results. |
| 151 | Jul 2024 | AI reaches a silver-medal score in Olympiad maths | [Research](https://deepmind.google/blog/ai-solves-imo-problems-at-silver-medal-level/) | The systems reached a silver-medal score under different conditions from human contestants. This was not an official medal awarded to a participant. Developer account. |
| 152 | Sep 2024 | OpenAI o1 spends more time on a problem | [Metadata · Research](https://openai.com/index/learning-to-reason-with-llms/) | Developer account. |
| 153 | Oct 2024 | Claude operates desktop interfaces | [Release](https://www.anthropic.com/news/3-5-models-and-computer-use) | Developer account. |
| 154 | Nov 2024 | MCP standardizes tool connections | [Release](https://www.anthropic.com/news/model-context-protocol) | Developer account. |
| 181 | Dec 2024 | Testing for alignment faking in Claude | [Preprint](https://arxiv.org/abs/2412.14093) | The authors call this “alignment faking.” The setup was deliberately constructed. It cannot establish how often this happens in ordinary use. First-party results. |
| 155 | Dec 2024 | DeepSeek-V3 combines sparse routing and compression | [Preprint](https://arxiv.org/abs/2412.19437) |  |
| 156 | Jan 2025 | ★ DeepSeek-R1 studies reasoning through rewards | [Preprint](https://arxiv.org/abs/2501.12948) · [Metadata · Paper](https://www.nature.com/articles/s41586-025-09422-z) · [Preprint](https://arxiv.org/abs/2402.03300) | The January preprint and September journal version have distinct bylines. The earlier DeepSeekMath paper provides background on the training method. |
| 182 | Feb 2025 | Claude Code enters the terminal | [Launch announcement](https://www.anthropic.com/news/claude-3-7-sonnet) · [System card](https://assets.anthropic.com/m/785e231869ea8b3b/original/claude-3-7-sonnet-system-card.pdf) | The model and the coding tool are distinct products announced on the same day. First-party results. |
| 157 | Mar 2025 | GR00T N1 models humanoid movement | [Preprint](https://arxiv.org/abs/2503.14734) |  |
| 183 | Mar 2025 | DAPO opens a reasoning training recipe | [Preprint](https://arxiv.org/abs/2503.14476) | First-party results. |
| 158 | Mar 2025 | Gemini Robotics turns instructions into movement | [Preprint](https://arxiv.org/abs/2503.20020) · [Release](https://deepmind.google/blog/gemini-robotics-brings-ai-into-the-physical-world/) |  |
| 184 | Mar 2025 | Tracing the circuits behind Claude’s answers | [Research paper](https://transformer-circuits.pub/2025/attribution-graphs/methods.html) · [Research paper](https://transformer-circuits.pub/2025/attribution-graphs/biology.html) | The graphs approximate selected parts of the computation. They leave some model behavior unexplained. First-party results. |
| 185 | May 2025 | Reasoning traces can leave out key hints | [Preprint](https://arxiv.org/abs/2505.05410) | The observed rates depend on the hints, models and tasks tested. First-party results. |
| 186 | May 2025 | Qwen tests a gate on each attention head | [Preprint](https://arxiv.org/abs/2505.06708) | First-party results. |
| 159 | May 2025 | AlphaEvolve searches for stronger algorithms | [Release](https://deepmind.google/blog/alphaevolve-a-gemini-powered-coding-agent-for-designing-advanced-algorithms/) · [Preprint](https://arxiv.org/abs/2506.13131) · [Research](https://deepmind.google/blog/alphaevolve-impact/) | Developer account. |
| 160 | May 2025 | Qwen3 mixes fast answers and extended reasoning | [Preprint](https://arxiv.org/abs/2505.09388) |  |
| 161 | Jun 2025 | V-JEPA 2 learns from unlabeled video | [Preprint](https://arxiv.org/abs/2506.09985) |  |
| 187 | Jun 2025 | MiniMax-M1 tackles long reasoning sessions | [Preprint](https://arxiv.org/abs/2506.13585) | A context limit measures what fits. It does not guarantee that every detail will be used accurately. First-party results. |
| 188 | Jun 2025 | FLUX.1 Kontext edits by example | [Preprint](https://arxiv.org/abs/2506.15742) | First-party results. |
| 162 | Jul 2025 | Gemini reaches the IMO gold threshold | [Research](https://deepmind.google/blog/advanced-version-of-gemini-with-deep-think-officially-achieves-gold-medal-standard-at-the-international-mathematical-olympiad/) · [Preprint](https://arxiv.org/abs/2507.06261) | The result concerns an experimental model. The Gemini 2.5 report provides background. The competition result is documented in the separate announcement. Developer account. |
| 163 | Jul 2025 | Kimi K2 focuses on tool use | [Preprint](https://arxiv.org/abs/2507.20534) |  |
| 164 | Aug 2025 | Genie 3 generates worlds you can explore | [Release](https://deepmind.google/blog/genie-3-a-new-frontier-for-world-models/) · [Preprint](https://arxiv.org/abs/2402.15391) | The linked preprint describes the original Genie. It cannot establish the full credits or performance of Genie 3. Developer account. |
| 165 | Aug 2025 | GPT-5 routes tasks between models | [System card](https://openai.com/index/gpt-5-system-card/) | Developer account. |
| 189 | Aug 2025 | GLM-4.5 trains for coding and tool use | [Preprint](https://arxiv.org/abs/2508.06471) | August dates the technical report. First-party results. |
| 190 | Oct 2025 | DeepSeek-OCR reads pages as compressed context | [Preprint](https://arxiv.org/abs/2510.18234) | Transcription accuracy does not establish comprehension of a long document. First-party results. |
| 191 | Nov 2025 | SAM 3 follows every match for a concept | [Preprint](https://arxiv.org/abs/2511.16719) | First-party results. |
| 192 | Nov 2025 | DeepSeekMath-V2 learns to check proofs | [Preprint](https://arxiv.org/abs/2511.22570) | The verifier is a learned model. Its judgments can still contain errors. First-party results. |
| 193 | Dec 2025 | DeepSeek-V3.2 selects which tokens to revisit | [Preprint](https://arxiv.org/abs/2512.02556) | First-party results. |
| 194 | Dec 2025 | Olmo 3 opens the model’s training history | [Preprint](https://arxiv.org/abs/2512.13961) | The date follows the technical paper rather than the initial model release. First-party results. |
| 195 | Dec 2025 | DeepSeek stabilizes wider residual paths | [Preprint](https://arxiv.org/abs/2512.24880) | First-party results. |
| 196 | Jan 2026 | Engram gives a model a lookup memory | [Preprint](https://arxiv.org/abs/2601.07372) | The table stores learned patterns. It is separate from a chat history or a database of user facts. First-party results. |
| 166 | Jan 2026 | AlphaGenome predicts the effects of DNA changes | [Metadata · Paper](https://www.nature.com/articles/s41586-025-10014-0) | The paper identifies multiple equal contributors. The names shown are a selection. Check the publisher’s byline for the full group and contribution markers. |
| 197 | Feb 2026 | Kimi K2.5 delegates work in parallel | [Preprint](https://arxiv.org/abs/2602.02276) | February marks the paper. Speed gains depend on the task and the cost of coordination. First-party results. |
| 198 | Feb 2026 | Voxtral transcribes speech as it arrives | [Preprint](https://arxiv.org/abs/2602.11298) | First-party results. |
| 199 | Feb 2026 | GLM-5 separates practice from learning | [Preprint](https://arxiv.org/abs/2602.15763) | First-party results. |
| 167 | Mar 2026 | GPT-5.4 integrates computer use | [Release](https://openai.com/index/introducing-gpt-5-4/) | Developer account. |
| 200 | Apr 2026 | Qwen3.5-Omni aligns speech with text | [Preprint](https://arxiv.org/abs/2604.15804) | The arXiv entry credits the Qwen Team collectively. First-party results. |
| 201 | Apr 2026 | DeepSeek-V4 combines two kinds of compression | [Preprint](https://arxiv.org/abs/2606.19348) · [Model announcement](https://deepseek.com/en/news/v4-preview/) · [Research index](https://deepseek.com/en/news/) | DeepSeek announced the preview on 24 April. The arXiv submission history lists 26 April. DeepSeek’s research index dates the paper to June. First-party results. |
| 202 | May 2026 | Turning Claude’s activations into words | [Research paper](https://transformer-circuits.pub/2026/nla/index.html) | The first three authors share equal credit. A useful reconstruction can still omit information or contain a misleading explanation. First-party results. |
| 168 | Jun 2026 | DiffusionGemma generates blocks of text | [Release](https://blog.google/innovation-and-ai/technology/developers-tools/diffusion-gemma-faster-text-generation/) · [Model](https://deepmind.google/models/gemma/diffusiongemma/) | Developer account. |
| 203 | Jul 2026 | Anthropic tests a shared workspace in Claude | [Research paper](https://transformer-circuits.pub/2026/workspace/index.html) | The workspace is an interpretation of the experiments. These results do not establish consciousness. First-party results. |
| 204 | Jul 2026 | Kimi K3 pairs vision with long coding sessions | [Model announcement](https://forum.moonshot.ai/t/kimi-k3-is-here-our-most-capable-model/480) | The source is the team’s launch post. The stated context size is a capacity limit. First-party results. |
| 205 | Aug 2026 | Qwen3.8-Next studies sparse attention | [Preprint](https://arxiv.org/abs/2608.30320) | The paper examines Qwen3.8-Flash-Next. Results may differ for other Qwen variants. First-party results. |
| 169 | Sep 2026 | GPT-6 Astra adds a deployment case study | [Safety report](https://openai.com/index/safety-overview-gpt-6-astra/) | Developer account. |
| 206 | Sep 2026 | Claude helps formalize Fermat’s Last Theorem | [Research report](https://www.anthropic.com/research/formalizing-fermats-last-theorem) · [Proof repository](https://github.com/anthropics/fermats-last-theorem) | Andrew Wiles established the theorem decades earlier. This formalization builds on human mathematics, including work from Kevin Buzzard’s project and flt-regular. First-party results. |
| 170 | Sep 2026 | DeepSeek compresses long-context memory | [Preprint](https://arxiv.org/abs/2609.19969) |  |
| 207 | Nov 2026 | Claude designs hardware for a physical trial | [Evaluation](https://www.anthropic.com/research/claude-electronics-design) · [Model announcement](https://www.anthropic.com/claude-fable-and-mythos-5-2) | The demonstration covered three designs with human assistance. It is a small sample. First-party results. |
| 171 | Nov 2026 | Gemini Robotics 2.5 learns new physical skills | [Release](https://deepmind.google/blog/gemini-robotics-2-5-accelerates-real-world-physical-intelligence/) | Developer account. |
| 172 | Nov 2026 | AlphaProof Code checks properties of software | [Technical report](https://deepmind.google/documents/36/Formal_Verification_of_Signal_4.pdf) · [Research](https://deepmind.google/blog/introducing-alphaproof-code/) | Developer account. |
| 173 | Nov 2026 | AI assists circuit optimization | [Research](https://openai.com/index/advancing-chip-design-with-our-models/) | Developer account. |
| 208 | Dec 2026 | Claude Code enters a randomized field trial | [Working paper](https://www.anthropic.com/research/working-papers/2026-03/coding-agents-in-the-social-sciences.pdf) · [Research summary](https://www.anthropic.com/research/social-science-rct) | Working paper. The follow-up window was six months. Longer-term effects remain uncertain. First-party results. |
| 174 | Dec 2026 | AlphaFold Kinome studies cell signaling | [Manuscript](https://storage.googleapis.com/deepmind-media/DeepMind.com/Blog/alphafold-kinome-mapping-the-internal-wiring-of-the-cell/Structure-based%20prediction%20of%20kinase%20signalling%20across%20evolution.pdf) · [Research](https://deepmind.google/blog/alphafold-kinome-mapping-the-internal-wiring-of-the-cell/) | The paper marks Basu, Zielinski, Assael and Curran as equal contributors. The linked manuscript alone does not establish peer review. Developer account. |
| 175 | Dec 2026 | GPT-6.3 Astra extends the time agents can work | [System card](https://deploymentsafety.openai.com/gpt-6-3-astra/gpt-6-3-astra.pdf) · [Release](https://openai.com/index/introducing-gpt-6-3-astra/) | The scores below come from OpenAI’s launch table. They depend on the chosen evaluations and test settings. They do not establish an overall ranking. Developer account. |
