This workspace now includes demo screens and components for testing the Resume Maker app.

- Demo screens (under `app/(tabs)`):
  - `resume.tsx` — list of sample resumes
  - `create.tsx` — a simple form to create a resume (shows demo alert)
  - `preview.tsx` — preview of a sample resume

- Components (under `components`):
  - `resume-card.tsx` — small card UI for a resume
  - `resume-form.tsx` — simple form used in `create.tsx`

- Data & assets:
  - `assets/sample-resume.json` — sample resume data used by list/preview

To test locally with Expo/React Native run the normal project start commands you already use (e.g. `yarn start` or `expo start`). Open the app and navigate to the new tabs/screens if you have a tab navigator setup. If you don't, you can import the new screens directly into your existing navigation for a quick trial.
