# My learning journey

1. Sign in with your own HCL ID.
2. Open **My learning journey**.
3. Find **Your next step**.
4. Click **Open step**.
5. Follow the **Do this** bullets.
6. Open **Open PDFs** when you need a guide. The Journey shows the PDF copy of each slide deck.
7. Open **Answer 3 quick questions** (or 4 for the release check).
8. Choose your answers. Add a few command/result lines for a hands-on task.
9. Click **Save task and answers** or **Save answers**.
10. Read **See answers and fixes**. Try again when you need practice.
11. Come back to see your teacher's marks and feedback.

The timeline shows seven open Docker steps:

- Check web and Docker.
- Run your first container.
- Build images and a C# API.
- Connect the task tracker.
- Review common mistakes.
- Try the Docker quiz.
- Check a release plan.

**To do** means you can start. **Working** means you marked the step as started. **Teacher will review** means your teacher must check your submission. **Make changes** means you should read the feedback and send updated work. **Done** means you met the completion rule.

The portal checks quiz answers and required submission fields. Your teacher checks hands-on work and reflections and gives course marks. Reach 21/30 in Quiz 1 to finish its step. A passing result from the earlier Quiz 1 keeps the step done; new attempts save separately. Practice scores do not add course marks.

Steps 1–3 need one command/result and three choices. Step 4 also needs a source file or GitHub link. Reflection uses three scenario choices and a next-goal choice. The release check uses four choices. These six activities do not ask for paragraph answers.

Open **See your saved work and feedback** to read a submission or download your file. You can check another step while your teacher reviews your work. Your earlier submissions stay available after a task changes.

**Coming later** holds future modules. Your teacher will open them later. The timeline uses the current published steps and their sequence. It does not impose new deadlines or block students from other open steps.

The PDF window opens as soon as you click. The first open fetches the private file from Drive. Large PDFs can still take time. Reopen the same file during your login to reuse the copy in memory. Sign-out clears that copy. A refresh, a new file version or the memory limit can require another fetch. You can download an open PDF to read it offline.

For maintainers: `src/journeyTimeline.ts` orders steps. `content/module18-activities.json` defines the six versioned short activities and server-side answer keys. `Activities.js` returns prompts/choices before submission and grades answers on the server. `ShortActivity.tsx` renders the form and feedback. Live milestones bind activity IDs/versions. Change the version when changing assessed questions; keep earlier entry snapshots. Existing/custom tasks without this binding retain the legacy form. Forms stay mounted while students switch steps, so the page keeps local draft fields until navigation or reload.
