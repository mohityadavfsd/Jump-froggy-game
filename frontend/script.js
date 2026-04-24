function parseInput() {
    const input = document.getElementById("arrayInput").value.trim();
    if (!input) return [];
    if (input.includes(" ")) return input.split(" ").map(Number);
    return input.split("").map(Number);
}

function renderStones(arr) {
    const stones = document.getElementById("stones");
    stones.innerHTML = "";

    arr.forEach((v, i) => {
        const s = document.createElement("div");
        s.className = "stone";
        s.dataset.index = i;
        s.innerHTML = `<div class="stone-label">${i}<br><span style="font-size:11px">${v}</span></div>`;
        stones.appendChild(s);
    });

    const frog = document.getElementById("frog");
    const first = stones.querySelector('.stone');

    if (first) {
        positionFrogAtElement(frog, first);
    }
}

function positionFrogAtElement(frog, stone) {
    const area = document.getElementById("gameArea");
    const areaRect = area.getBoundingClientRect();
    const stoneRect = stone.getBoundingClientRect();

    frog.style.left = `${stoneRect.left - areaRect.left + stoneRect.width / 2}px`;
    frog.style.top = `${stoneRect.top - areaRect.top - 12}px`;
}

function wait(ms) {
    return new Promise(r => setTimeout(r, ms));
}

async function animatePath(path) {
    const stones = document.getElementById("stones").children;
    const frog = document.getElementById("frog");

    for (let i = 1; i < path.length; i++) {
        const target = stones[path[i]];
        if (!target) break;

        const area = document.getElementById("gameArea");
        const areaRect = area.getBoundingClientRect();
        const rect = target.getBoundingClientRect();

        const left = rect.left - areaRect.left + rect.width / 2;
        const top = rect.top - areaRect.top - 12;

        frog.style.top = `${top - 40}px`;
        await wait(150);

        frog.style.left = `${left}px`;
        await wait(400);

        frog.style.top = `${top}px`;
        await wait(150);
    }
}

document.getElementById('playBtn').addEventListener('click', async () => {
    const arr = parseInput();

    if (!arr.length) {
        document.getElementById('result').innerText = 'Enter valid input';
        return;
    }

    renderStones(arr);

    if (arr.length > 1 && arr[0] === 0) {
        document.getElementById('result').innerText = 'Cannot move';
        return;
    }

    try {
        const res = await fetch('http://localhost:3000/calculate', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ array: arr })
        });

        const data = await res.json();

        if (data.jumps === -1) {
            document.getElementById('result').innerText = 'Cannot reach end';
            return;
        }

        document.getElementById('result').innerText =
            'Minimum Jumps: ' + data.jumps;

        await animatePath(data.path);

    } catch (e) {
        document.getElementById('result').innerText =
            'Backend not running';
    }
});