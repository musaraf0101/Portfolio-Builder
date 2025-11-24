# Portfolio Builder - Client-Side Bio/Portfolio Website Generator

A fully client-side portfolio builder that allows users to select from professional templates, customize content in the browser, and download complete website files as a ZIP. No backend required, completely privacy-friendly.

## Features

- **3 Professional Templates**: Simple Portfolio, Creative Portfolio, and Professional Bio
- **Browser-Based Editing**: Edit all content directly in the browser with live preview
- **Image Upload**: Upload and embed images directly (converted to base64)
- **Color Customization**: Change colors, fonts, and styling
- **Live Preview with Device Modes**: See changes in real-time with Desktop/Tablet/Mobile views
- **Responsive Preview**: Test your portfolio on different screen sizes
- **LocalStorage Auto-Save**: Your edits are automatically saved locally
- **ZIP Download**: Download complete website files (HTML, CSS, JS) with your customizations
- **100% Client-Side**: No backend, no database, no data sent to servers
- **Privacy-Friendly**: All data stays in your browser
- **Reset Function**: Start fresh with one click
- **Easily Expandable**: Add more templates by following the simple template structure

## Tech Stack

- **React 19** - UI framework
- **Vite** - Build tool and dev server
- **JSZip** - ZIP file generation
- **FileSaver.js** - File download functionality
- **LocalStorage** - Temporary edit persistence

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open http://localhost:5173 in your browser.

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` folder, ready for static hosting.

## How It Works

1. **Select a Template**: Browse the gallery and click on a template
2. **Edit Content**: Use the sidebar editor to customize:
   - Text fields (name, tagline, bio, etc.)
   - Images (upload from your device)
   - Colors (primary, secondary, background)
   - Fonts
3. **Live Preview**: See your changes instantly in the preview pane
4. **Download**: Click "Download ZIP" to get your complete website

## Template Structure

Each template consists of:
- `index.html` - HTML structure with `{{placeholder}}` syntax
- `style.css` - Styling with customizable color variables
- `script.js` - Optional JavaScript functionality
- `thumbnail.png` - Preview image for the gallery

### Adding New Templates

1. Create a new folder in `public/templates/templateX/`
2. Add `index.html`, `style.css`, `script.js`, and `thumbnail.png`
3. Use `{{fieldName}}` placeholders for editable content
4. Add template configuration to `src/templates.js`

Example placeholder usage:
```html
<h1>{{name}}</h1>
<p>{{bio}}</p>
<img src="{{profileImage}}" alt="Profile">
```

## Deployment

This app can be deployed to any static hosting service:

- **Vercel**: `vercel deploy`
- **Netlify**: Drag and drop the `dist` folder
- **GitHub Pages**: Push to gh-pages branch
- **Cloudflare Pages**: Connect your repo

## Browser Compatibility

- Chrome/Edge: ✅ Full support
- Firefox: ✅ Full support
- Safari: ✅ Full support
- Mobile browsers: ✅ Responsive design

## Privacy & Security

- No user data is sent to any server
- All editing happens in the browser
- LocalStorage is used only for temporary auto-save
- Downloaded files contain only your customizations
- Original template files remain untouched

## License

MIT License - Feel free to use and modify for your projects.
