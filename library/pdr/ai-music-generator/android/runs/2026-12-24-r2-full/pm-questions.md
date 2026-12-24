# AI Music Generator · Android R2 · PM questions

Local working note for the next Android draft. All questions are unsent. The A53 run on 17.1.0.2612211 records the app’s behavior. Intended behavior still needs a product decision. The approved Android v1 table has no tagged PM questions in the Knowledge Center preview.

## Seven decisions behind nine question failures

| Source | Observation | Question for PM |
|---|---|---|
| Q-R2-011 · TC-011 | The keyboard hide key keeps the description. Tapping outside leaves the keyboard open. | Should tapping outside the description close the keyboard? |
| Q-8 · TC-014, TC-027 | Paste and tags can exceed 5,000 characters. A warning appears and generation is disabled. | Should the generator preserve all text and block generation, truncate to 5,000 characters, or reject the change? |
| Q-R2-029 · TC-029 | The photo picker shows the count and Next after the first selection. | Should the panel and a disabled Next button also appear with zero photos selected? |
| Q-5 · TC-056 | No completion notice appeared away from the generator, with notifications allowed. | Should a banner or notification open My AI Music when a task finishes away from the page? |
| Q-R2-143 · TC-143, TC-144 | Newest and Oldest follow the time added to Favorite. | Should Favorite sort by the time of the heart tap or the time of generation? |
| Q-R2-183 · TC-183 | Hiding Samsung’s full-screen landscape keyboard reveals Cancel and OK. | Must Rename actions remain accessible while the landscape keyboard is open? |
| Q-R2-185 · TC-185 | The landscape Music library has no search field. | Should Search Music and its generator notice appear in landscape, or only in portrait? |

## Other decisions for the next draft

- **R-066 · O-21** Should the time counter preview the target while dragging the waveform, or update on release?
- **Q-25 · O-17** When the prompt and controls conflict, which should take precedence for language, supplied lyrics, singer, instrumental mode and length?
- **Q-17 · historical** What should the offline message say? The R1 network failures already have tickets. R2 carried those rows without a new network test.

Q-4 still needs the two Jira images. Q-15 is blocked by the missing Report command. Neither is a new PM submission.
