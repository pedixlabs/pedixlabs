# PedixLabs

**Free early screening for autism and dyslexia, for every child in India.**

We are a non-profit. We built a tool that can screen children for autism and dyslexia, so we can help India find these cases faster and more efficiently. The tool is free. NGOs are our partners; they bring the families and use the tool at camps.

This repo has our main website. It is one HTML file, `index.html`. There is no build step: just open it in a browser.

![PedixLabs home page](docs/images/home-hero.png)

> PedixLabs is a screening, not a diagnosis. Only a qualified clinician can diagnose autism or dyslexia.

---

## Why we are doing this

There are not enough developmental paediatricians, child psychologists and special educators in India, and most of them work in big cities. A lot of families find out about autism or dyslexia only when the child is already struggling at school.

India also has many languages, so a test made only for English or Hindi misses many children. So the tool has to be cheap, quick and easy to run in a camp, a school or an NGO centre, mostly with no specialist in the room.

![Support starts with noticing early](docs/images/for-parents.png)

---

## The session is a video call

Pedi is our guide, an orange 2D cartoon avatar. Every session starts with Pedi calling the child, like a video call. The child picks up and just talks to Pedi, so they don't feel like they are taking a test. A parent or guardian sits beside the child the whole time.

We are going to use a speech-to-speech model, so Pedi talks and the child talks back. No reading or typing is needed.

| Pedi is calling | On the call |
|---|---|
| ![Incoming call from Pedi](docs/images/video-call-incoming.png) | ![Video call with Pedi](docs/images/video-call.png) |

The demo on the home page works like this: answer the call, and Pedi talks with captions. There is a small "You" camera tile and normal call buttons (mic, camera, Pedi's voice, end call). The demo uses the browser's voice for now and nothing is saved.

---

## The screening path

Every session follows the same 8 steps, in a fixed order: one task gets done, then the next. It takes about as long as a doctor's visit.

1. **Consent**: digital and written consent, in English, Hindi and the local language. Nothing starts before every signature is in.
2. **Questions**: adaptive questions for the parent, starting with the child's age.
3. **Age setup**: the age the parent reports sets the task difficulty and the settings of every later model.
4. **Balloon game**: the child follows a floating balloon with their eyes.
5. **Name game**: Pedi calls the child's name and waits for a response.
6. **Copy the face**: the child copies happy, surprised and silly faces.
7. **Words and recall**: saying words, listening and remembering, in the family's language.
8. **Results**: a screening meter, a dyslexia prediction and next steps, given at the end like a blood test report.

![The screening path](docs/images/screening-path.png)

---

## Meet the swarm

Seven small models and one decider. Each one watches a single kind of signal, so no single model decides a child's result.

![Meet the swarm](docs/images/meet-the-swarm.png)

| Character | Model | What it does |
|---|---|---|
| Quizzy | Questionnaire | Adaptive questions for the parent (gradient boosting) |
| Ages | Age-adaptive | Takes the reported age and sets up every later model |
| Looky | Gaze | Where the child looks, and the pattern over time |
| Smiles | Expression | Seven facial expressions, in real time |
| Wiggle | General motion | Repetitive movement when no movement task is given |
| Moves | Body movement | Compares movement in set tasks |
| Wordy | Dyslexia | Speak, listen, recall and read, in national and regional languages |
| Judge | Stacking | Logistic regression that weighs every signal into one result |

---

## Privacy: we pay for it ourselves

We are giving privacy at our own cost; that's why it is a non-profit.

- **A private instance per camp.** Each camp gets its own GPU instance (E2E Networks, India) and its own copy of the final model. No two events share data.
- **Learns only when confident.** The camp's copy learns only from cases it is very sure of. Unclear cases are checked by clinicians.
- **Video deleted, weights locked.** When the camp ends, all video and images are deleted. Only encrypted, signed model weights are kept (CryptoTensors with safetensors).
- **No worse models.** A new global model ships only if it beats the current one on a held-out labelled set.

We are honest about one thing: camps don't have computers of their own, so today the video does reach a server we run. Privacy comes from giving every event its own instance and deleting everything after it. With hospital partners, training will happen on their own machines and we will get only the weights.

What we keep: the child's name, serial number and result, so each child gets their own result. Raw data is never shown to NGOs or parents.

---

## Research page

We publish our architecture, methods, forms, results and graphs, so reviewers can check the work. We keep the code, model weights, datasets and security details private, to keep children and the system safe.

**System map**: from the tablet at a camp to the result in a parent's hands, and back into the next model. You can click any part to see what it does.

![System map](docs/images/research-system-map.png)

**Learning map**: every camp is a client. It gets a copy of the model, learns, deletes the video, and sends back only locked weights.

![Learning map](docs/images/research-learning-map.png)

The research page also has a signal map, a weight security section, a data lifecycle map, model cards, our paper draft, limitations, and a table of what we publish and what we keep.

---

## Camps and partners

We screen together with NGOs, schools, anganwadis and the open community. We bring the tablets, Pedi, the trained models and training for the team, free of charge.

![Events page](docs/images/events.png)

---

## Website pages

| Page | What is on it |
|---|---|
| Home | Hero, for parents, meet the swarm, the video call demo, screening path, after a camp, sample result, camp gallery, host a camp |
| Research | System map, signal map, learning map, weight security, data lifecycle, model cards, paper, limitations, what we publish |
| Us | Why we exist, our charter, how we work, who we're looking for, contact form |
| Events | Camp gallery, a camp day, ways to work with us, host a camp form |
| Policy | All our policies in plain words, with the hard cases |
| Commitments | Scaling policy (5 gates) and what we promise |

It also has a Hindi toggle (hero and the call demo), site search with `Ctrl K`, and light and dark mode. It works on phones too.

<img src="docs/images/mobile-home.png" alt="PedixLabs on a phone" width="300">

---

## Working on the site

- Open `index.html` in a browser. That's it, no install.
- **Photos:** the pictures are illustrations for now. To put a real photo in, add it to `PHOTO_SRC` in the script (for example `PHOTO_SRC.camp='data:image/jpeg;base64,...'`). It replaces that scene everywhere. Scene names: `parent`, `camp`, `balloon`, `reading`, `consent`, `results`.
- **Gallery captions:** the `PHOTOS` array.
- **Model cards:** the `MCD` array. **System map text:** the `N` object.
- **Policies:** the `POL` array. **Limitations:** the `LIM` array.
- **Colours:** CSS variables at the top of `<style>` (`--o5` is our main orange).

This is our only website file. We upgrade this one; we don't make new ones.

### Still to do

- Real camp photos, taken with families' consent.
- Contact email `hello@pedixlabs.org` is a placeholder, and the forms don't send yet.
- Model results (sensitivity, specificity, AUC) are pending until the clinical evaluation is done.
- How long results are kept, and how a parent can withdraw consent after a camp.
- Policies are drafts for legal review.

---

## Repo structure

```
.
├── index.html          # the whole website
├── README.md
└── docs/
    └── images/         # screenshots used in this README
```

## Contact

hello@pedixlabs.org

*PedixLabs is a screening aid, not a diagnosis. Only a qualified clinician can diagnose autism or dyslexia.*
