# Whole-Class Versioning and Revision-Control Activity

## Activity purpose

In this activity, the class will collectively produce a new version of a small Node.js application.

Git and GitHub will be used as the revision-control tools, but the main purpose of the activity is to demonstrate:

- The difference between a software version and a file revision
- The difference between a repository and a local working copy
- How changes are recorded as revisions
- How multiple developers can work concurrently
- How change descriptions form a project history
- How branches keep parallel work separate
- How changes are reviewed and merged
- How conflicts can occur
- How a completed collection of revisions becomes a new release

The application begins as:

```text
Version 1.0.0
```

After the class contributions have been reviewed and merged, the completed project will become:

```text
Version 1.1.0
```

The individual commits created by students are **revisions**.

The final `v1.1.0` tag identifies a complete **software version or release**.

---

# Class repository

```text
https://github.com/hscanlan/node_versiondemo
```

The application reads every `.json` file in the `entries` folder and displays the file’s `name` and `message` values on the homepage.

Each student will contribute one JSON file.

---

# Important privacy rule

This is a public repository.

Do not include:

- Your student number
- Your address
- Your phone number
- Your personal email address
- Any other private information

Use your GitHub username as your filename.

---

# Activity overview

The class will follow this revision-control process:

```text
Obtain a working copy
        ↓
Create a separate line of work
        ↓
Modify a project file
        ↓
Test the modification
        ↓
Record the revision
        ↓
Submit the revision
        ↓
Review and merge revisions
        ↓
Create a new software release
```

---

# Part 1: Examine the starting software version

Before making changes, we need to identify the version of the application from which everyone is starting.

A software version identifies a particular state of the complete system. All students should begin from the same version so that later changes can be compared to a known baseline.

## Open the original repository

Open:

```text
https://github.com/hscanlan/node_versiondemo
```

Locate and open:

```text
package.json
```

Find the version property:

```json
{
  "version": "1.0.0"
}
```

For this activity, this is the starting software version:

```text
node_versiondemo v1.0.0
```

## Version versus revision

The value `1.0.0` identifies the complete application release.

During the activity, students will create individual Git commits. Each commit represents a new revision of one or more project files.

For example:

```text
Application version: v1.0.0

Revision A: Add Jordan's entry
Revision B: Add Priya's entry
Revision C: Correct an invalid JSON file
Revision D: Merge the class contributions

Application version: v1.1.0
```

The revisions record how the project changed.

The version identifies the completed state produced by those revisions.

---

# Part 2: Fork the repository

In this part, you will create your own GitHub copy of the class repository.

The original repository is the instructor’s controlled copy. Students are not given direct permission to change it. A fork gives each student a separate GitHub repository in which they are allowed to create branches and upload revisions.

## Why not only clone the instructor’s repository?

A **clone** creates a local copy on your computer.

Cloning does not automatically give you permission to upload changes to the original repository.

If you cloned only this repository:

```text
hscanlan/node_versiondemo
```

you could read and modify the files locally, but GitHub would normally reject your attempt to push changes because the repository belongs to the instructor.

A **fork** creates your own GitHub repository:

```text
YOUR-GITHUB-USERNAME/node_versiondemo
```

You own that fork, so you can push branches and commits to it.

The complete relationship is:

```text
Instructor's repository
        ↓ fork
Your GitHub repository
        ↓ clone
Your local working copy
```

The instructor’s repository remains the official shared repository.

Your fork provides a place where you can publish your proposed revisions.

Your clone provides the local files on which you actually work.

## Create your fork

1. Open:

   ```text
   https://github.com/hscanlan/node_versiondemo
   ```

2. Click **Fork**.

3. Keep the repository name:

   ```text
   node_versiondemo
   ```

4. Click **Create fork**.

You should now have:

```text
https://github.com/YOUR-GITHUB-USERNAME/node_versiondemo
```

Do not begin editing files on GitHub yet.

---

# Part 3: Create a local working copy

In this part, you will clone your fork to your computer.

A revision-control repository stores the project history, but developers normally work on local copies of the project files. Your local working copy is where you will edit and test the application.

## Clone your fork

Replace `YOUR-GITHUB-USERNAME` with your GitHub username:

```bash
git clone https://github.com/YOUR-GITHUB-USERNAME/node_versiondemo.git
```

Move into the project:

```bash
cd node_versiondemo
```

Open it in Visual Studio Code:

```bash
code .
```

When `code .` is unavailable, open Visual Studio Code manually and select:

```text
File → Open Folder
```

Choose the `node_versiondemo` folder.

## Confirm the remote repository

Run:

```bash
git remote -v
```

You should see your fork identified as `origin`:

```text
origin  https://github.com/YOUR-GITHUB-USERNAME/node_versiondemo.git
```

At this point, there are three copies involved:

```text
Instructor repository on GitHub
Your fork on GitHub
Your local working copy
```

The local working copy is the version you will edit.

---

# Part 4: Connect to the official repository

In this part, you will connect your local repository to the instructor’s original repository.

Your fork may become outdated as other students’ revisions are merged. Adding the original repository as `upstream` gives you a way to retrieve the newest official project history.

## Add the original repository

Run:

```bash
git remote add upstream https://github.com/hscanlan/node_versiondemo.git
```

Confirm the connections:

```bash
git remote -v
```

You should see:

```text
origin    Your fork
upstream  Instructor's official repository
```

These names have different purposes:

| Remote | Purpose |
|---|---|
| `origin` | Where you publish your branches and revisions |
| `upstream` | Where you retrieve the official class version |

You will push your work to `origin`.

You will later retrieve the completed class project from `upstream`.

---

# Part 5: Run and verify version 1.0.0

Before modifying the application, you will run the original version.

This creates a known baseline. If the program works before your change but fails afterward, you have evidence that the problem was introduced by a later revision.

## Install the dependencies

Run:

```bash
npm install
```

## Start the application

Run:

```bash
npm start
```

You should see:

```text
Server running on http://localhost:3000
```

Open:

```text
http://localhost:3000
```

Confirm that the existing example entry appears.

## Stop the application

Return to the terminal and press:

```text
Ctrl + C
```

You have now verified the starting state:

```text
node_versiondemo v1.0.0
```

---

# Part 6: Create a branch for a parallel revision

In this part, you will create a separate line of development for your contribution.

A branch allows your revision to exist independently from the main project. This makes it possible for the entire class to work concurrently without immediately changing the official `main` branch.

## Examine the current branch

Run:

```bash
git branch
```

You should be on:

```text
main
```

The `main` branch represents the current official line of development in your fork.

## Create your branch

Run:

```bash
git switch -c entry-YOUR-GITHUB-USERNAME
```

For example:

```bash
git switch -c entry-jsmith
```

Confirm the branch:

```bash
git branch
```

You should see:

```text
* entry-jsmith
  main
```

The asterisk identifies your active branch.

Your new revision will be created on this branch rather than directly on `main`.

---

# Part 7: Modify the working copy

In this part, you will make the actual project change.

Each student will create a separate JSON file. Because students are modifying different files, the revision-control system should be able to combine most of the contributions automatically.

## Create your entry file

Inside the `entries` folder, create:

```text
YOUR-GITHUB-USERNAME.json
```

For example:

```text
entries/jsmith.json
```

Do not modify:

```text
entries/example.json
```

Do not modify another student’s file.

## Add your content

Use this structure:

```json
{
  "name": "Your first name",
  "message": "Write one sentence about versioning or revision control."
}
```

Example:

```json
{
  "name": "Jordan",
  "message": "Revision control preserves the history of a project's files."
}
```

Possible message topics include:

- Why older revisions may be needed
- Why commit descriptions matter
- How branches support parallel work
- How repositories preserve project history
- Why conflicts require human decisions
- How tags identify releases
- The difference between a version and a revision

## JSON requirements

Your file must:

- Use a unique filename
- End in `.json`
- Start with `{`
- End with `}`
- Use double quotation marks
- Include the `name` property
- Include the `message` property
- Contain no private information

---

# Part 8: Examine the unrecorded change

In this part, you will inspect the working copy before recording the revision.

Revision-control systems distinguish between files that merely exist in the working directory and changes that have been formally saved in project history.

## Check the status

Run:

```bash
git status
```

Your file should appear under:

```text
Untracked files
```

This means:

- The file exists in your local working copy.
- Git can see the file.
- The file is not yet part of a recorded revision.

At this moment, your change can still be edited or deleted without affecting the repository history.

---

# Part 9: Test the proposed revision

In this part, you will verify that the application works with your modification.

A revision should generally be recorded only after the developer believes the change works and is worth preserving.

## Start the application

Run:

```bash
npm start
```

Open:

```text
http://localhost:3000
```

Confirm that:

- Your name appears.
- Your message appears.
- Your filename appears as the source.
- The page does not display `Invalid JSON`.
- The original entry still appears.
- The application starts without errors.

Stop the application:

```text
Ctrl + C
```

When the program works, your change is ready to be recorded as a revision.

---

# Part 10: Add the file to revision control

In this part, you will tell Git that the new file should be included in the next recorded revision.

Adding and committing are separate actions. Adding selects the file for the next revision; committing actually records that revision in repository history.

## Stage your file

Run:

```bash
git add entries/YOUR-GITHUB-USERNAME.json
```

For example:

```bash
git add entries/jsmith.json
```

Check the status:

```bash
git status
```

Your file should now appear under:

```text
Changes to be committed
```

The file is now staged.

It has not yet been committed.

The process is:

```text
Working-copy change
        ↓ git add
Staged change
        ↓ git commit
Recorded revision
```

---

# Part 11: Record the revision and change description

In this part, you will create a commit.

A commit records the selected file state as a revision. The commit also includes a description explaining what changed. These descriptions form part of the project’s change-log.

## Commit your revision

Run:

```bash
git commit -m "Add entry for YOUR-GITHUB-USERNAME"
```

For example:

```bash
git commit -m "Add entry for jsmith"
```

## Examine the revision

Run:

```bash
git log --oneline -5
```

Your commit should appear at the top.

It will have an identifier similar to:

```text
a1b2c3d Add entry for jsmith
```

The identifier belongs to the source-code revision.

It is not the same as the application version number `1.0.0`.

## Good change descriptions

A useful change description explains what changed:

```text
Add entry for jsmith
```

A poor description provides little useful historical information:

```text
stuff
```

```text
changes
```

```text
done
```

Someone examining the repository months later should be able to understand the purpose of the revision from its description.

---

# Part 12: Publish the revision to your fork

In this part, you will copy your local branch and commit to your GitHub fork.

The revision currently exists only in your local repository. Publishing it makes the branch available online so it can be reviewed and proposed for inclusion in the shared project.

## Push your branch

Run:

```bash
git push -u origin entry-YOUR-GITHUB-USERNAME
```

For example:

```bash
git push -u origin entry-jsmith
```

Your revision now exists in:

```text
Local repository
        ↓ push
Your GitHub fork
```

It does not yet exist in the instructor’s official `main` branch.

---

# Part 13: Propose the revision for the official repository

In this part, you will create a pull request.

A pull request asks the repository maintainer to examine a branch and decide whether its revisions should be merged into the official project history.

## Open the pull request

GitHub may display:

```text
Compare & pull request
```

Click it.

When that button is unavailable:

1. Open your fork.
2. Select **Pull requests**.
3. Select **New pull request**.
4. Select **compare across forks**.

Configure:

```text
Base repository: hscanlan/node_versiondemo
Base branch: main

Head repository: YOUR-GITHUB-USERNAME/node_versiondemo
Compare branch: entry-YOUR-GITHUB-USERNAME
```

The base is the official project branch.

The compare branch contains your proposed revision.

## Pull-request title

Use:

```text
Add entry for YOUR-GITHUB-USERNAME
```

## Pull-request description

Use:

```markdown
## Proposed revision

- Added one JSON entry to the `entries` folder.
- Used my GitHub username as the filename.
- Tested the application locally.
- Confirmed that the application displays the entry correctly.
```

## Examine the difference

Open the **Files changed** tab.

You should normally see exactly one new file:

```text
entries/YOUR-GITHUB-USERNAME.json
```

The pull request provides a visual comparison between the current official revision and your proposed revision.

Submit the pull request.

---

# Part 14: Review and merge revisions

In this part, the instructor will review student revisions before adding them to the official repository.

Revision control allows changes to be inspected before they become part of the shared codebase. A reviewer can accept the revision, reject it, or request corrections.

## Possible outcomes

Your revision may be:

- Approved and merged
- Returned for correction
- Rejected because it changes unrelated files
- Blocked by a conflict
- Closed because it does not follow the required format

A merged pull request means your revision has become part of the official project history.

It does not automatically create a new software version by itself.

The class must first finish combining the required revisions into a stable release.

---

# Part 15: Correct an existing revision

In this part, you may be asked to revise your contribution.

Corrections should be made on the same branch. When another commit is pushed to that branch, the existing pull request updates automatically.

## Switch to your contribution branch

Run:

```bash
git switch entry-YOUR-GITHUB-USERNAME
```

Edit and test your file.

Stage the correction:

```bash
git add entries/YOUR-GITHUB-USERNAME.json
```

Record another revision:

```bash
git commit -m "Correct JSON entry"
```

Publish it:

```bash
git push
```

Your branch now contains more than one revision:

```text
Revision 1: Add entry
Revision 2: Correct entry
```

The pull request displays the combined result of the branch.

This demonstrates that a file may pass through several revisions before being accepted into a release.

---

# Part 16: Retrieve the merged class revisions

In this part, you will update your local repository with revisions that were accepted into the instructor’s official repository.

Your local working copy does not update automatically when other contributions are merged.

## Switch to main

Run:

```bash
git switch main
```

## Retrieve official repository information

Run:

```bash
git fetch upstream
```

`git fetch` retrieves information about new revisions without immediately changing your working files.

## Merge the official changes

Run:

```bash
git merge upstream/main
```

Your local `main` branch should now contain the merged class contributions.

## Update your fork

Run:

```bash
git push origin main
```

You now have the revised class project in:

```text
Instructor repository
Your fork
Your local working copy
```

---

# Part 17: Examine the project history

In this part, you will inspect how many individual revisions produced the current project state.

The current files show only the latest state. The revision history shows how that state was created.

## View the commit history

Run:

```bash
git log --oneline
```

Look for student revisions such as:

```text
Add entry for student-a
Add entry for student-b
Correct entry for student-c
Merge pull request
```

## View branches and merges

Run:

```bash
git log --oneline --graph --decorate --all
```

This displays a text-based representation of:

- The mainline
- Branches
- Individual revisions
- Merge points

## Inspect one revision

Copy a commit identifier and run:

```bash
git show COMMIT-ID
```

For example:

```bash
git show a1b2c3d
```

Git can show:

- Which file changed
- Which lines were added
- Which lines were removed
- Who created the revision
- When it was created
- Why the developer said it was created

---

# Part 18: Observe a controlled conflict

In this instructor-led part, two selected groups will modify the same region of the same file.

Most class contributions use separate files and should merge automatically. To demonstrate a conflict, two groups must intentionally change the same line in different ways.

## Starting file

The instructor will provide:

```text
class-message.txt
```

Starting content:

```text
Revision control is important because __________.
```

## Group A revision

Group A changes the line to:

```text
Revision control is important because it preserves project history.
```

## Group B revision

Group B changes the same line to:

```text
Revision control is important because it supports team collaboration.
```

Both groups create revisions on separate branches.

The first revision can be merged normally.

The second branch now disagrees with the official version in the same region of the same file.

The revision-control system can identify the disagreement, but it cannot determine the intended final sentence.

## Resolved version

The class may decide that the final content should be:

```text
Revision control is important because it preserves project history and supports team collaboration.
```

A new revision records the conflict resolution.

This demonstrates that merging is not always a purely mechanical operation. Some conflicts require a developer to understand the meaning of both changes.

---

# Part 19: Create version 1.1.0

In this instructor-led part, the merged revisions will be identified as a new software version.

Individual commits identify changes to project files. A release tag identifies the complete collection of files that form a particular application version.

## Update the product version

The instructor updates `package.json`:

```json
{
  "version": "1.1.0"
}
```

The change is committed:

```bash
git add package.json
git commit -m "Prepare version 1.1.0 release"
```

## Tag the release

The instructor creates a tag:

```bash
git tag -a v1.1.0 -m "Class contribution release"
```

The tag is published:

```bash
git push origin v1.1.0
```

The tag identifies the exact revisions needed to reconstruct the release.

The relationship is now:

```text
Many student file revisions
        ↓
Reviewed and merged project state
        ↓
Version 1.1.0 release
```

---

# Part 20: Compare version 1.0.0 and version 1.1.0

In this final part, the class will compare two identifiable software versions.

Revision control allows the class to determine exactly what changed between the original release and the completed class release.

The instructor can run:

```bash
git diff v1.0.0 v1.1.0
```

The class can also examine the revisions included between the releases:

```bash
git log --oneline v1.0.0..v1.1.0
```

This answers two different questions:

```text
git diff:
What content changed?
```

```text
git log:
Which recorded revisions produced the change?
```

The final application can be run again:

```bash
npm start
```

The homepage should now display the class contributions included in version `1.1.0`.

---

# Key concepts demonstrated

## Repository

The managed collection of project files and revision history.

## Working copy

The local files a developer edits and tests.

## Revision

A recorded change to one or more files.

## Commit

The Git operation that records a revision.

## Change-log

The history built from commits and their descriptions.

## Branch

A separate line of project development.

## Merge

The operation that combines revisions from different branches.

## Conflict

A disagreement that occurs when changes cannot be combined automatically.

## Tag

A logical label attached to a specific point in project history.

## Version

An identifiable state of the complete software system.

## Release

A version formally made available to a group of users.

---

# Activity completion checklist

- [ ] I identified the starting software version as `1.0.0`.
- [ ] I understand the difference between a version and a revision.
- [ ] I forked the repository so I would have permission to publish changes.
- [ ] I cloned my fork to create a local working copy.
- [ ] I connected my repository to the official upstream repository.
- [ ] I ran the original version before changing it.
- [ ] I created a separate branch.
- [ ] I created one project modification.
- [ ] I inspected the untracked change.
- [ ] I tested the modification.
- [ ] I staged the file.
- [ ] I committed the revision with a meaningful description.
- [ ] I pushed the branch to my fork.
- [ ] I proposed the revision using a pull request.
- [ ] I examined how revisions are reviewed and merged.
- [ ] I retrieved revisions created by the rest of the class.
- [ ] I examined the project’s revision history.
- [ ] I observed how a conflict is resolved.
- [ ] I understand how the merged revisions became version `1.1.0`.

---

# Final distinction

```text
Git commit identifiers
represent individual revisions.
```

```text
v1.0.0 and v1.1.0
represent identifiable software versions.
```

Git is the tool used in the activity.

Versioning and revision control are the concepts being demonstrated.
