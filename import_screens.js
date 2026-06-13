const fs = require('fs');
const path = require('path');
const https = require('https');

const screens = [
    {
        name: 'what-if',
        url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ6Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpZCiVodG1sX2Y1Y2NhMzQwMzc4ZjQ0OWZiZTJlNzZlY2YxZGU0MTA1EgsSBxDko7at5wIYAZIBIgoKcHJvamVjdF9pZBIUQhI5MTIxMTEzMTQ4NjUyMDA3NzM&filename=&opi=89354086'
    },
    {
        name: 'portfolio',
        url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ6Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpZCiVodG1sXzI2YWYyZjc2ODU4YzRiYzY4ZjUwZjAyNGQ1YWJlZjYxEgsSBxDko7at5wIYAZIBIgoKcHJvamVjdF9pZBIUQhI5MTIxMTEzMTQ4NjUyMDA3NzM&filename=&opi=89354086'
    },
    {
        name: 'xai-panel',
        url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ6Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpZCiVodG1sXzM5Yjc3NzAxNTQ5NTRhZTQ4YWEyMmE0ZjA0YTNmMzE5EgsSBxDko7at5wIYAZIBIgoKcHJvamVjdF9pZBIUQhI5MTIxMTEzMTQ4NjUyMDA3NzM&filename=&opi=89354086'
    },
    {
        name: 'analytics-flow',
        url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ6Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpZCiVodG1sXzQxOWE4N2ViZjlhMjRjNDM4OTM2YzdkNzM5NmI0YzFlEgsSBxDko7at5wIYAZIBIgoKcHJvamVjdF9pZBIUQhI5MTIxMTEzMTQ4NjUyMDA3NzM&filename=&opi=89354086'
    },
    {
        name: 'traffic-performance',
        url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ6Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpZCiVodG1sX2RlY2FlMzkzMTViMjQ2YzBhMzZkMDBjNjQ3MDA0OTZkEgsSBxDko7at5wIYAZIBIgoKcHJvamVjdF9pZBIUQhI5MTIxMTEzMTQ4NjUyMDA3NzM&filename=&opi=89354086'
    }
];

function fetchHtml(url) {
    return new Promise((resolve, reject) => {
        https.get(url, (res) => {
            let data = '';
            res.on('data', chunk => data += chunk);
            res.on('end', () => resolve(data));
        }).on('error', reject);
    });
}

function convertHtmlToJsx(html) {
    // Extract body content
    let bodyMatch = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
    let bodyContent = bodyMatch ? bodyMatch[1] : html;
    
    // Convert attributes to JSX
    let jsx = bodyContent
        .replace(/class=/g, 'className=')
        .replace(/for=/g, 'htmlFor=')
        .replace(/stroke-width/g, 'strokeWidth')
        .replace(/stroke-linecap/g, 'strokeLinecap')
        .replace(/stroke-linejoin/g, 'strokeLinejoin')
        .replace(/fill-rule/g, 'fillRule')
        .replace(/clip-rule/g, 'clipRule')
        .replace(/viewbox/gi, 'viewBox')
        .replace(/preserveaspectratio/gi, 'preserveAspectRatio')
        .replace(/vector-effect/gi, 'vectorEffect')
        .replace(/oninput="[^"]*"/gi, '')
        .replace(/onclick="[^"]*"/gi, '')
        .replace(/style="([^"]*)"/g, (match, styleStr) => {
            let styleObj = {};
            styleStr.split(';').forEach(rule => {
                if (!rule.trim()) return;
                let [key, value] = rule.split(':');
                key = key.trim().replace(/-([a-z])/g, g => g[1].toUpperCase());
                styleObj[key] = value.trim();
            });
            return `style={${JSON.stringify(styleObj)}}`;
        });
    
    // Close self-closing tags
    jsx = jsx.replace(/<input([^>]*?[^\/])>/g, '<input$1 />');
    jsx = jsx.replace(/<img([^>]*?[^\/])>/g, '<img$1 />');
    jsx = jsx.replace(/<br([^>]*?[^\/])>/g, '<br$1 />');
    jsx = jsx.replace(/<hr([^>]*?[^\/])>/g, '<hr$1 />');
    jsx = jsx.replace(/<!--[\s\S]*?-->/g, ''); // Remove comments because they break JSX
    
    return jsx;
}

async function main() {
    let appDir = path.join(__dirname, 'ecommerce-app');
    let srcAppDir = path.join(appDir, 'src', 'app');
    
    if (!fs.existsSync(srcAppDir)) {
        console.error('Target directory not found: ' + srcAppDir);
        process.exit(1);
    }
    
    let firstHtml = '';

    for (let screen of screens) {
        console.log(`Fetching ${screen.name}...`);
        let html = await fetchHtml(screen.url);
        if (!firstHtml) firstHtml = html;
        
        let jsxContent = convertHtmlToJsx(html);
        
        // Wrap in a React component
        let componentCode = `
import React from 'react';

export default function ${screen.name.replace(/-/g, '')}Page() {
    return (
        <div className="bg-surface text-on-surface flex w-full min-h-screen overflow-x-hidden">
            ${jsxContent}
        </div>
    );
}
`;
        let screenDir = path.join(srcAppDir, screen.name);
        if (screen.name === 'portfolio') {
             screenDir = srcAppDir; // Make portfolio the home page
        } else {
             if (!fs.existsSync(screenDir)) fs.mkdirSync(screenDir, { recursive: true });
        }
        
        let targetFile = path.join(screenDir, 'page.tsx');
        fs.writeFileSync(targetFile, componentCode.trim());
        console.log(`Written ${targetFile}`);
    }
    
    // Extract tailwind config
    let twConfigMatch = firstHtml.match(/tailwind\.config\s*=\s*(\{[\s\S]*?\})\s*<\/script>/);
    if (twConfigMatch) {
        try {
            // Need to parse the string like a JS object to extract the theme part cleanly
            let configCode = twConfigMatch[1];
            // Write a basic tailwind config merging the extracted one
            let newTwConfig = `
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: ${configCode}.theme,
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/container-queries')
  ],
};
export default config;
`;
            fs.writeFileSync(path.join(appDir, 'tailwind.config.ts'), newTwConfig.trim());
            console.log('Updated tailwind.config.ts');
        } catch (e) {
            console.error('Failed to parse tailwind config from HTML', e);
        }
    }
    
    // Inject custom CSS
    let cssMatch = firstHtml.match(/<style>([\s\S]*?)<\/style>/);
    if (cssMatch) {
        let customCss = cssMatch[1];
        let globalCssPath = path.join(srcAppDir, 'globals.css');
        let globalCss = fs.readFileSync(globalCssPath, 'utf8');
        fs.writeFileSync(globalCssPath, globalCss + '\\n' + customCss);
        console.log('Updated globals.css');
    }
    
    // Install tailwind plugins
    console.log('Please run: npm install @tailwindcss/forms @tailwindcss/container-queries inside ecommerce-app');
}

main().catch(console.error);
