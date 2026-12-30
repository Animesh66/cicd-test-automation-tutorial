# CI/CD Pipeline for Test Automation tutorial

Code for the YouTube series **CI/CD Pipeline for Test Automation** on [Learn with Animesh](https://www.youtube.com/@learn_with_animesh): 20 lectures, from your first commit to a complete pipeline with GitHub Actions, Docker, Jenkins, Playwright and a real demo shop.

The `main` branch has the finished project from the last lecture. Every lecture also has its own branch, with the project exactly as it is at the end of that lecture.

## Before you start

- Install [Node.js](https://nodejs.org) 24, Git and [VS Code](https://code.visualstudio.com). You also need a free GitHub account, and from lecture 15 [Docker Desktop](https://www.docker.com/products/docker-desktop/).
- Start the demo shop, which we test in this series: follow the README of [demo-front-end](https://github.com/Animesh66/demo-front-end). It needs MongoDB. The shop opens on http://localhost:5173 and its API on http://localhost:3000.

## Get the code of a lecture

```bash
git clone https://github.com/Animesh66/cicd-test-automation-tutorial.git
cd cicd-test-automation-tutorial
git checkout lecture-20-complete-pipeline
npm install
npx playwright install chromium
```

To code along with a lecture, start from the branch of the lecture before it. For example, for lecture 6 start from `lecture-05-logs-and-errors`.

## Run the tests

```bash
npm test                 # all tests
npm run check            # TypeScript check
npx playwright test --ui # Playwright UI mode
```

## To run the workflows in your own copy

1. Fork this repository, or push the code to your own one, and switch on Actions.
2. In **Settings > Secrets and variables > Actions**, add the variable `TEST_USER_EMAIL` and the secret `TEST_USER_PASSWORD`. Use invented values. On your computer, copy `.env.example` to `.env`.
3. In **Settings > Pages**, choose **GitHub Actions** as the source.
4. In **Settings > Environments**, create `production` with yourself as a required reviewer, and write your own GitHub name in the image names in `compose.yaml`.


## The important files

| File or folder | What it does | Lecture |
| --- | --- | --- |
| `tests/`, `pages/`, `fixtures/` | The Playwright tests, page objects and test data | 2 |
| `.github/workflows/` | The pipelines | 4 |
| `.env.example` | Which variables the tests need | 9 |
| `.github/actions/start-shop/` | Our own action, which starts the demo shop | 12 |
| `docker/`, `compose.yaml` | The shop and the tests in containers | 15 |
| `scripts/summary.mts` | The small table on the page of a run | 17 |
| `Jenkinsfile`, `jenkins/` | The same pipeline in Jenkins | 19 |

## All lectures

| Lecture | Topic | Branch |
| --- | --- | --- |
| 1 | What is CI/CD? A simple guide for testers | [`lecture-01-introduction`](https://github.com/Animesh66/cicd-test-automation-tutorial/tree/lecture-01-introduction) |
| 2 | Git and GitHub for testers: commit, branch, pull request, merge conflict | [`lecture-02-git-and-github`](https://github.com/Animesh66/cicd-test-automation-tutorial/tree/lecture-02-git-and-github) |
| 3 | Prepare your Playwright tests for a CI/CD pipeline | [`lecture-03-prepare-tests`](https://github.com/Animesh66/cicd-test-automation-tutorial/tree/lecture-03-prepare-tests) |
| 4 | Your first GitHub Actions workflow: YAML, jobs, steps and runners | [`lecture-04-first-workflow`](https://github.com/Animesh66/cicd-test-automation-tutorial/tree/lecture-04-first-workflow) |
| 5 | Read GitHub Actions logs and fix a failed pipeline | [`lecture-05-logs-and-errors`](https://github.com/Animesh66/cicd-test-automation-tutorial/tree/lecture-05-logs-and-errors) |
| 6 | Run Playwright tests in GitHub Actions step by step | [`lecture-06-playwright-in-actions`](https://github.com/Animesh66/cicd-test-automation-tutorial/tree/lecture-06-playwright-in-actions) |
| 7 | Save Playwright reports, screenshots and traces in GitHub Actions | [`lecture-07-reports-and-traces`](https://github.com/Animesh66/cicd-test-automation-tutorial/tree/lecture-07-reports-and-traces) |
| 8 | GitHub Actions triggers: push, pull request, schedule and manual runs | [`lecture-08-triggers`](https://github.com/Animesh66/cicd-test-automation-tutorial/tree/lecture-08-triggers) |
| 9 | GitHub Actions secrets and environment variables for test automation | [`lecture-09-secrets`](https://github.com/Animesh66/cicd-test-automation-tutorial/tree/lecture-09-secrets) |
| 10 | Start your app and a database in GitHub Actions: service containers | [`lecture-10-shop-and-database`](https://github.com/Animesh66/cicd-test-automation-tutorial/tree/lecture-10-shop-and-database) |
| 11 | Block a bad merge: required checks and branch rules on GitHub | [`lecture-11-pull-request-checks`](https://github.com/Animesh66/cicd-test-automation-tutorial/tree/lecture-11-pull-request-checks) |
| 12 | Smoke and regression stages with GitHub Actions and Playwright tags | [`lecture-12-smoke-and-regression`](https://github.com/Animesh66/cicd-test-automation-tutorial/tree/lecture-12-smoke-and-regression) |
| 13 | Playwright sharding in GitHub Actions: parallel machines, one report | [`lecture-13-shards`](https://github.com/Animesh66/cicd-test-automation-tutorial/tree/lecture-13-shards) |
| 14 | Cross browser testing in GitHub Actions with a matrix and npm cache | [`lecture-14-browser-matrix`](https://github.com/Animesh66/cicd-test-automation-tutorial/tree/lecture-14-browser-matrix) |
| 15 | Docker basics for testers: image, container, Dockerfile and Docker Compose | [`lecture-15-docker-basics`](https://github.com/Animesh66/cicd-test-automation-tutorial/tree/lecture-15-docker-basics) |
| 16 | Run Playwright tests in Docker: same result on every computer | [`lecture-16-playwright-in-docker`](https://github.com/Animesh66/cicd-test-automation-tutorial/tree/lecture-16-playwright-in-docker) |
| 17 | Publish Playwright reports on GitHub Pages and get alerts for failed tests | [`lecture-17-report-page-and-alerts`](https://github.com/Animesh66/cicd-test-automation-tutorial/tree/lecture-17-report-page-and-alerts) |
| 18 | Flaky tests in your CI pipeline: find them, fix them, set them aside safely | [`lecture-18-flaky-tests`](https://github.com/Animesh66/cicd-test-automation-tutorial/tree/lecture-18-flaky-tests) |
| 19 | Jenkins pipeline for Playwright tests with Docker, step by step | [`lecture-19-jenkins`](https://github.com/Animesh66/cicd-test-automation-tutorial/tree/lecture-19-jenkins) |
| 20 | The complete CI/CD pipeline: from push to release, plus 10 interview questions | [`lecture-20-complete-pipeline`](https://github.com/Animesh66/cicd-test-automation-tutorial/tree/lecture-20-complete-pipeline) |
