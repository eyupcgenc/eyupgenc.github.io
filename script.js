const toggle = document.getElementById('modeToggle');
const body = document.body;
const mainTitle = document.getElementById('mainTitle');
const subTitle = document.getElementById('subTitle');
const terminalContent = document.getElementById('terminalContent');

// --- MATRIX EFEKTİ ---
const canvas = document.getElementById('matrixCanvas');
const ctx = canvas.getContext('2d');
let width = canvas.width = window.innerWidth;
let height = canvas.height = window.innerHeight;
const letters = Array(256).join(1).split('');
const matrixChars = "01010101SYSTEM_SECURE_NETWORK_ADMIN_ROOT_ACCESS";
const fontSize = 16;
let intervalId = null;

window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
});

function drawMatrix() {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
    ctx.fillRect(0, 0, width, height);
    ctx.fillStyle = '#0F0';
    ctx.font = fontSize + 'px monospace';
    letters.map((y_pos, index) => {
        const text = matrixChars.charAt(Math.floor(Math.random() * matrixChars.length));
        const x_pos = index * fontSize;
        ctx.fillText(text, x_pos, y_pos);
        if (y_pos > height && Math.random() > 0.975) letters[index] = 0;
        letters[index] = y_pos + fontSize;
    });
}

// --- TERMİNAL SİMÜLASYONU ---
const commands = [
    { cmd: "uptime", out: "up 420 days, 15:30, 2 users, load average: 0.05" },
    { cmd: "nmap -sP 192.168.1.0/24", out: "Starting Nmap... 254 hosts up (0.003s latency)." },
    { cmd: "smartctl -a /dev/sda", out: "SMART overall-health self-assessment test result: PASSED" },
    { cmd: "whoami", out: "root (System Architect)" }
];

function typeTerminal() {
    terminalContent.innerHTML = "";
    let delay = 0;

    commands.forEach((item, index) => {
        setTimeout(() => {
            terminalContent.innerHTML += `<p><span class="prompt">root@server:~#</span> <span class="cmd">${item.cmd}</span></p>`;
        }, delay);
        
        delay += 800;

        setTimeout(() => {
            let colorClass = "output";
            if(item.cmd.includes("uptime")) colorClass = "text-green";
            if(item.cmd.includes("smartctl")) colorClass = "text-green";
            
            terminalContent.innerHTML += `<p class="${colorClass}">${item.out}</p>`;
            terminalContent.scrollTop = terminalContent.scrollHeight;
        }, delay);

        delay += 1500;
    });
}

// --- MOD DEĞİŞTİRME VERİLERİ ---
const hrData = {
    title: "Eyüp Genç",
    sub: "IT System Specialist"
};

// Burayı güncelliyoruz:
const geekData = {
    title: "Eyüp Genç", // Eskisi: "./root_user"
    sub: "IT System Specialist" // Eskisi: "System.Infrastructure.Init..."
};

toggle.addEventListener('change', () => {
    body.classList.toggle('geek-mode');
    
    mainTitle.style.opacity = 0;
    subTitle.style.opacity = 0;

    setTimeout(() => {
        if (body.classList.contains('geek-mode')) {
            mainTitle.innerText = geekData.title;
            subTitle.innerText = geekData.sub;
            if (!intervalId) intervalId = setInterval(drawMatrix, 50);
            typeTerminal(); 
        } else {
            mainTitle.innerText = hrData.title;
            subTitle.innerText = hrData.sub;
            clearInterval(intervalId);
            intervalId = null;
            ctx.clearRect(0, 0, width, height);
            terminalContent.innerHTML = "";
        }
        mainTitle.style.opacity = 1;
        subTitle.style.opacity = 1;
    }, 300);
});