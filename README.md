# Three Taps

**One IBA student card for attendance, campus payment and campus entry.**

Three Taps is a Human Computer Interaction (HCI) course project at the Institute of Business Administration (IBA), Karachi, Fall 2026. Students at IBA mark attendance through a phone app, pay cash at campus vendors, and search the parking lot row by row. Each of these depends on something that often fails: the campus Wi-Fi, a phone, exact change, or luck.

Three Taps replaces them with one physical card, tapped in three places:

| Tap | Where | What happens |
|---|---|---|
| Attendance | Classroom door | Marks the student present. A random Face ID check on some taps stops proxy attendance; if the check fails, attendance is held for the instructor to confirm. |
| Payment | Canteen and print shop | Pays from the card balance, with the remaining balance shown. Balance is added at the IBA Finance Office. |
| Entry | Main gate | Checks the card and the car's windscreen sticker, logs entry and prints a receipt. A roadside sign shows free spots in each parking row. |

Every tap is written to one shared ledger for each student.

## What's in this repository

| Path | Contents |
|---|---|
| [`ThreeTaps_Phase3_Paper.pdf`](ThreeTaps_Phase3_Paper.pdf) | Phase 3 research paper: evaluation, results, discussion and limitations |
| [`ThreeTaps_Phase3_Paper.tex`](ThreeTaps_Phase3_Paper.tex) | LaTeX source of the paper (figures in `fig/`) |
| [`index.html`](index.html) | Interactive prototype, a single self-contained HTML file |

## Running the prototype

Download `index.html` and open it in Chrome on a laptop or desktop. No install, server or internet connection is needed.

- Use the buttons at the top to switch between the nine pages: door reader, instructor roll, vendor point of sale, student app, gate, roadside sign, parking simulation, Finance desk and ledger log.
- The buttons under each device simulate a student tapping their card.
- Press **F** to open the facilitator panel. It controls the clock, the Face ID result, the sticker result and the vehicle speed, and runs the nine scripted usability tasks (T1 to T9) with timers and error counts.
- Open the file with `?view=gallery` at the end of the address to see all nine pages side by side.

All data is simulated and kept in memory; **Reset All** in the facilitator panel restores it.

## Building the paper

```bash
pdflatex ThreeTaps_Phase3_Paper.tex
pdflatex ThreeTaps_Phase3_Paper.tex
```

## Key findings (Phase 3)

From an online study with 27 IBA students:

- 22 of 27 had attendance fail or need a retry in the last month, and 25 of 27 had trouble paying on campus.
- Half of the drivers spend five minutes or more finding a parking spot.
- 96% read the parking sign correctly and 78% understood the declined payment screen. The failed Face ID screen (67%) is being reworded.
- 20 of 27 said one card would be better than today.
- A keystroke-level model predicts a card tap about three to four times faster than the current phone code flow.

See the paper for the full method, results and limitations.

## Contributors

- **Haris Khalid** (ERP 28557)
- **Ahsan Imran** (ERP 28376)
- **Saad Inam** (ERP 29068)

Course instructor: Dr. Shakeel Khoja.

## Acknowledgements

We thank everyone who answered our survey, Mr. Salman of the Adamjee canteen, Fasih Khubaib for sharing the ParkPool survey responses, and our Phase 1 interviewees.
