# FLOWBOARD

FLOWBOARD is a responsive, local-first project management workspace built with HTML, CSS, and vanilla JavaScript. It runs without a build step or external services.

## Run locally

Open `index.html` in a modern browser, or serve this folder with any static web server. For example, if Python is installed, run the following command from this folder.

```sh
python -m http.server 8080
```

Then open `http://localhost:8080`. Any existing static server works as well.

## Deploy

Upload `index.html`, `styles.css`, and `app.js` together to a static host. Keep their relative paths unchanged. No server-side routing configuration is needed because navigation uses URL fragments. The deployment ZIP includes these files and this README.

## Workspace features

- Overview with live project progress, deadlines, attention items, and activity.
- Project creation, editing, color and icon selection, team assignments, and confirmed deletion.
- Five-column Kanban boards with task creation, editing, deletion, priorities, dates, tags, and assignees.
- Drag tasks between columns on desktop. On touch devices, select a column and edit a task's status.
- Search and filters, a monthly calendar, team management, notifications, and workspace switching.
- Light and dark themes, a collapsible sidebar, and keyboard search with Ctrl+K or Cmd+K.
- Local backup export and restore under Settings. Restoring and resetting require confirmation.

The initial workspace contains demo data. Project progress is the percentage of its tasks marked Completed. Deleting a project also deletes its tasks after confirmation.

## Storage and limitations

Data and preferences are saved in the browser's LocalStorage under `flowboard.workspace.v1`. They persist across refreshes on the same browser and origin. Clearing browser storage removes the data. Browsers may restrict storage for local files, so a static server is recommended.

FLOWBOARD has no authentication, server database, or real-time collaboration. Team members and notifications are local workspace records. Separate browsers and devices do not share data. Browser storage has a quota, and the app reports save failures. Export a backup before clearing data or moving browsers.

## Verification

The application was checked in Chromium at desktop, tablet, and mobile viewport sizes. Browser workflows covered project creation and deletion, task creation, editing, deletion and native drag-and-drop, refresh persistence, calendar navigation, team management, search, theme changes, and backup restoration.
