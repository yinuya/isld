# ISLD App — Indian Sign Language Dictionary

A responsive HTML/CSS/Vanilla JavaScript dictionary with local caching, search, keyword-based categories, favorites, theme settings, a dedicated video page, and a Firebase Realtime Database editor.

## Run locally

1. Extract `ISLD-App.zip`.
2. Open the folder in a local static web server. For example, in the folder run `python -m http.server 8000`.
3. Visit `http://localhost:8000`.
4. Open `http://localhost:8000/edit.html` to manage records.

A static server is recommended because browsers may restrict some features when opening files directly with `file://`. Firebase features require internet access. Local cached browsing and LocalStorage remain available without Firebase connectivity.

## Firebase setup

The supplied project configuration is in `js/firebase-config.js`. The browser Firebase config/API key is not a database password. Secure the database with Firebase Authentication and Realtime Database Security Rules.

1. In Firebase Console, enable **Realtime Database**.
2. Enable **Authentication → Email/Password**.
3. Create an editor account in Firebase Authentication. Do not add a public sign-up form to the site.
4. In Realtime Database Rules, use the following as a starting point (replace the email with the editor account you created):

```json
{
  "rules": {
    "dictionary": {
      ".read": true,
      "$entryId": {
        ".write": "auth != null && auth.token.email === 'YOUR-EDITOR-EMAIL@example.com'"
      }
    }
  }
}
```

This allows visitors to read the dictionary and only the specified signed-in editor to write. For production, consider stricter validation rules and role-based custom claims. Never use open public write rules.

## Edit dictionary data

1. Visit `edit.html`.
2. Sign in with the authorized Firebase email/password account.
3. Enter the title, type, language and direct video URL.
4. Select **Save to Firebase**. The record is written to `/dictionary/{id}`.
5. Use the saved-entry search to find records by title, type, language or video URL. Use Edit or Delete beside an existing record.
6. Use Export JSON to download the current records. Import JSON accepts an array of entries and uploads each record to Firebase.

Example record:

```json
{
  "id": "isl001",
  "title": "Hello",
  "type": "word",
  "videoUrl": "https://your-host.example/hello.mp4",
  "language": "English",
  "createdAt": "2026-12-13"
}
```

Use a direct video file URL (such as MP4) accessible to the browser. A webpage URL or an expiring share link may not play in the HTML5 video element. Ensure the host permits cross-origin media access where needed. Add your own thumbnail file under `assets/thumbnails/` or provide a public image URL.

## Storage and sync behavior

LocalStorage keys:
- `isld_dictionary` — cached dictionary entries
- `isld_selected_video` — selected entry for `video.html`
- `isld_favorites` — favorite entry IDs
- `isld_search_history` — recent searches
- `isld_categories` — reserved category cache key
- `isld_settings` — theme preferences

The main app attempts to read Firebase `/dictionary` on startup when the SDK is available. Successful remote data replaces the local cache; if Firebase cannot be reached, the app uses its local cache and sample demonstration records. The editor writes changes to Firebase and updates the browser cache.

## Automatic categories

`js/category.js` contains a local keyword/pattern classifier. It is not an external AI model. It suggests categories from title, description, category and type. Add or adjust keyword patterns in that file to improve classification for your dataset. The current home screen intentionally does not display category, thumbnail or description fields.

## Important sample-data note

The included entries and SVG thumbnails are interface demonstration data only. They do not contain verified Indian Sign Language video demonstrations. Add reviewed, accurate ISL videos before using the dictionary as a learning reference.

## Project structure

- `index.html` — dictionary interface
- `video.html` — selected video player
- `edit.html` — authenticated Firebase data editor
- `css/` — visual system and responsive styles
- `js/` — storage, database, search, categories, navigation, theme, player and editor
- `data/dictionary.json` — starter sample data
- `assets/thumbnails/` — local SVG sample thumbnails
