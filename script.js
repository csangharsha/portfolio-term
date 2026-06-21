const input = document.getElementById('command-input');
const output = document.getElementById('output');
const terminalScreen = document.getElementById('terminal-screen');
const vsCodeScreen = document.getElementById('vs-code-editor');
const windowTitle = document.getElementById('window-title');

document.getElementById('date').innerHTML = new Date().toLocaleString();

let history = [];
let historyIndex = -1;

const commands = {
    help: "Available: [about, experience, skills, projects, contact, code, clear, exit]",
    about: "Sangharsha Chaulagain | Cloud Developer & Software Engineer | Sydney, AU. Expert in backend scalability.",
    skills: "• Cloud: AWS (Lambda, S3, EC2, SQS)\n• Languages: Java, Python, JS, Kotlin, Swift\n• DB: PostgreSQL, MongoDB, InfluxDB",
    experience: "1. GBST - Desktop Support Analyst (Current)\n2. DigimaLabs - Software Engineer\n3. Fusemachines - Software Engineer",
    projects: "• Health Insurance Marketplace\n• Trade Thrust Mobile App\n• SAE eLearning System",
    contact: "Email: sangharsha.chaulagain@gmail.com | LinkedIn: /in/s-chaulagain"
};

const files = {
    "about.txt": "NAME: Sangharsha Chaulagain\nROLE: Cloud Developer & Software Engineer\n\nI am an experienced engineer with 7+ years in the industry. Currently focused on cloud infrastructure and backend systems in Sydney.",
    "experience.md": "# Experience\n\n## GBST (Sydney)\n**Desktop Support Analyst** | Dec 2025 - Present\n- Infrastructure support and system optimization.\n\n## DigimaLabs (Sydney)\n**Software Engineer** | 2024 - 2025\n\n## Fusemachines (Nepal)\n**Software Engineer** | 2020 - 2022",
    "skills.json": "{\n  \"languages\": [\"Java\", \"Python\", \"JavaScript\", \"Swift\", \"Kotlin\"],\n  \"cloud\": [\"AWS Lambda\", \"S3\", \"EC2\", \"SQS\", \"CloudWatch\"],\n  \"devops\": [\"Docker\", \"Git\", \"CI/CD\", \"Grafana\"]\n}",
    "contact.html": "\n<p>Email: sangharsha.chaulagain@gmail.com</p>\n<p>LinkedIn: <a href='#'>/in/s-chaulagain</a></p>\n<p>GitHub: <a href='#'>/csangharsha</a></p>"
};

input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        const cmd = input.value.trim().toLowerCase();
        handleCommand(cmd);
        if(cmd !== "") history.push(cmd);
        historyIndex = history.length;
        input.value = '';
    } else if (e.key === 'ArrowUp') {
        if (historyIndex > 0) {
            historyIndex--;
            input.value = history[historyIndex];
        }
    }
});

function handleCommand(cmd) {
    printLine(`➜ ~ ${cmd}`, "command");
    if (cmd === 'code') {
        openEditor();
    } else if (cmd === 'exit' || cmd === 'quit') {
        closeEditor();
    } else if (cmd === 'clear') {
        output.innerHTML = '';
    } else if (commands[cmd]) {
        typeEffect(commands[cmd]);
    } else if (cmd !== "") {
        printLine(`-bash: command not found: ${cmd}. Type 'help' for info.`, "error");
    }
}

function openEditor() {
    terminalScreen.classList.add('hidden');
    vsCodeScreen.classList.remove('hidden');
    windowTitle.innerText = "Visual Studio Code - Portfolio";
}

function closeEditor() {
    if (vsCodeScreen.classList.contains('hidden')) return; 
    vsCodeScreen.classList.add('hidden');
    terminalScreen.classList.remove('hidden');
    windowTitle.innerText = "sangharsha@sydney-node: ~";
    printLine("Exited VS Code. Terminal focused.", "highlight");
    setTimeout(() => input.focus(), 10);
}

function printLine(text, type = "") {
    const div = document.createElement('div');
    div.className = `line ${type}`;
    div.innerHTML = text;
    output.appendChild(div);
    terminalScreen.scrollTop = terminalScreen.scrollHeight;
}

function typeEffect(text) {
    const div = document.createElement('div');
    div.className = "line";
    output.appendChild(div);
    
    // Replace all \n with <br> before typing
    let formattedText = text.replace(/\n/g, '<br>');
    
    let i = 0;
    const interval = setInterval(() => {
        // Use innerHTML instead of innerText to support the <br> tags
        if (text.charAt(i) === "\n") {
            div.innerHTML += "<br>";
        } else {
            div.innerHTML += text.charAt(i);
        }
        
        i++;
        if (i >= text.length) clearInterval(interval);
        terminalScreen.scrollTop = terminalScreen.scrollHeight;
    }, 5);
}

function openFile(fileName) {
    document.getElementById('active-tab-name').innerHTML = `${fileName} <span class="close-tab" onclick="closeEditor()">×</span>`;
    document.getElementById('file-content').innerText = files[fileName];
    document.getElementById('editor-lang').innerText = `Language: ${fileName.split('.').pop().toUpperCase()}`;
}

document.addEventListener('click', () => {
    if (vsCodeScreen.classList.contains('hidden')) {
        input.focus();
    }
});