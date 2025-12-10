# devops-capstone


Minimal Node + Express app for the DevOps capstone task.


## What it does
- Exposes a single route `/` that returns the plain text `DevOps Pipeline Working`.


## Setup (local)
1. Clone the repo:
```bash
git clone https://github.com/<your-username>/devops-capstone.git
cd devops-capstone
```
2. Install dependencies:
```bash
npm install
```
3. Run locally:
```bash
npm start
# or for development with auto-reload
npm run dev
```
4. Visit http://localhost:3000/ and you should see the text: `DevOps Pipeline Working`.


## Example curl
```bash
curl -i http://localhost:3000/
```


## Commit & Push (example)
```bash
git init
git add .
git commit -m "Initial commit: simple express app with single route /"
git branch -M main
git remote add origin https://github.com/<your-username>/devops-capstone.git
git push -u origin main
```


## Notes for CI / deployment
- Use `npm start` to run the app in production.
- Configure `PORT` environment variable if your host uses a different port.
```


---