const fs = require('fs');

function replaceInFile(file, regex, replacement) {
    let content = fs.readFileSync(file, 'utf8');
    content = content.replace(regex, replacement);
    fs.writeFileSync(file, content);
}

// Auditlogs.jsx
replaceInFile('src/components/admin/Auditlogs.jsx', /const \[scanlineOpacity, setScanlineOpacity\] = useState\(0\.4\);/g, 'const [, setScanlineOpacity] = useState(0.4);');
replaceInFile('src/components/admin/Auditlogs.jsx', /const \[logs, setLogs\] = useState/g, 'const [logs] = useState');

// SupportMessage.jsx
replaceInFile('src/components/admin/SupportMessage.jsx', /const \[ticketsList, setTicketsList\] = useState/g, 'const [ticketsList] = useState');

// UserDetails.jsx
replaceInFile('src/components/admin/UserDetails.jsx', /const \[whitelistAddresses, setWhitelistAddresses\] = useState/g, 'const [whitelistAddresses] = useState');
replaceInFile('src/components/admin/UserDetails.jsx', /const \[securityLogs, setSecurityLogs\] = useState/g, 'const [securityLogs] = useState');

// UserDirectory.jsx
replaceInFile('src/components/admin/UserDirectory.jsx', /import { useEffect, useState } from 'react';/, "import { useState } from 'react';");
replaceInFile('src/components/admin/UserDirectory.jsx', /const \[users, setUsers\] = useState/g, 'const [users] = useState');

console.log('Fixed linting errors');
