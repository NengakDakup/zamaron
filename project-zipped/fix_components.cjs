const fs = require('fs');
const path = require('path');

const dir = path.join(process.cwd(), 'src/components/admin');
const files = fs.readdirSync(dir)
    .filter(file => file.endsWith('.jsx'))
    .map(file => path.join(dir, file));

files.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');
    
    // Check if there is an early return for nested
    if (/if\s*\(nested\)\s*return\s*<div[^>]*>.*?<\/div>\s*;/.test(content)) {
        content = content.replace(/if\s*\(nested\)\s*return\s*<div[^>]*>.*?<\/div>\s*;/g, '');
        
        // Wrap aside with {!nested && ( ... )} if not already wrapped
        if (content.includes('<aside') && !content.includes('{!nested && (<aside')) {
            // Because there could be nested elements inside <aside>, regex matching of <aside... </aside> can be tricky if it contains </aside> somehow?
            // Actually it's simple enough if there's only one <aside>.
            // Let's use a non-greedy match.
            content = content.replace(/(<aside[\s\S]*?<\/aside>)/, '{!nested && ($1)}');
        }
        
        fs.writeFileSync(file, content);
        console.log('Fixed', file);
    }
});
